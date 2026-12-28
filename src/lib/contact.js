import { createServerFn } from "@tanstack/react-start";
import { contactRequestSchema } from "./validation/contact";

export const submitContactRequest = createServerFn({ method: "POST" })
  .validator((data) => data)
  .handler(async ({ data }) => {
    const validation = contactRequestSchema.safeParse(data);
    if (!validation.success) {
      return {
        success: false,
        error: "Please check the form and try again.",
        fieldErrors: validation.error.flatten().fieldErrors,
      };
    }

    const { spamReason, isOutsideIllinois } = await import("../server/contact/spam");
    const reason = spamReason(validation.data);
    if (reason) {
      // Drop it quietly: no database row, no emails, and a normal answer to the bot.
      console.info("Contact spam blocked:", reason);
      return { success: true };
    }

    const request = normalizeContactRequest(validation.data);
    const outsideArea = isOutsideIllinois(request.zip_code);

    try {
      const [
        { insertContactRequest, updateContactEmailStatus },
        { sendOwnerNotification, sendCustomerConfirmation },
      ] = await Promise.all([
        import("../server/contact/repository"),
        import("../server/contact/email"),
      ]);
      if (await isRepeatSubmission(request)) {
        console.info("Contact spam blocked: repeat");
        return { success: true };
      }
      const requestId = await insertContactRequest(request);
      console.info("Contact request created", requestId);

      try {
        await sendOwnerNotification(request, { outsideArea });
        await safelyUpdateEmailStatus(
          updateContactEmailStatus,
          requestId,
          "notification_email",
          "sent",
        );
        console.info("Owner notification sent", requestId);
      } catch {
        await safelyUpdateEmailStatus(
          updateContactEmailStatus,
          requestId,
          "notification_email",
          "failed",
        );
        console.info("Owner notification failed", requestId);
      }

      // No automatic confirmation for ZIP codes outside Illinois: these are often
      // bots using someone else's email. The owner still gets the request.
      if (outsideArea) {
        console.info("Customer confirmation skipped (outside Illinois)", requestId);
        return { success: true };
      }

      try {
        await sendCustomerConfirmation(request);
        await safelyUpdateEmailStatus(
          updateContactEmailStatus,
          requestId,
          "customer_email",
          "sent",
        );
        console.info("Customer confirmation sent", requestId);
      } catch {
        await safelyUpdateEmailStatus(
          updateContactEmailStatus,
          requestId,
          "customer_email",
          "failed",
        );
        console.info("Customer confirmation failed", requestId);
      }

      return { success: true };
    } catch (error) {
      if (error instanceof Error && error.message === "Contact request persistence failed") {
        console.error("Contact request persistence failed:", error.message);
      }
      return {
        success: false,
        error: "Something went wrong while sending your request. Please try again.",
      };
    }
  });

function normalizeContactRequest(data) {
  return {
    name: data.name,
    phone: data.phone.replace(/\s+/g, " "),
    email: data.email.toLowerCase(),
    zip_code: data.zipCode,
    service: data.service,
    requested_date: data.date ?? null,
    requested_time: data.time ?? null,
    message: data.message ?? null,
  };
}

async function safelyUpdateEmailStatus(updateContactEmailStatus, requestId, field, status) {
  try {
    await updateContactEmailStatus(requestId, field, status);
  } catch {
    console.info("Contact email status update failed", requestId);
  }
}

// More than 2 requests from the same email or phone in 10 minutes is treated as spam.
async function isRepeatSubmission(request) {
  try {
    const { getSupabaseServerClient } = await import("../server/contact/supabase");
    const since = new Date(Date.now() - 10 * 60 * 1000).toISOString();
    const recent = (column, value) =>
      getSupabaseServerClient()
        .from("contact_requests")
        .select("id", { count: "exact", head: true })
        .gte("created_at", since)
        .eq(column, value);
    const [byEmail, byPhone] = await Promise.all([
      recent("email", request.email),
      recent("phone", request.phone),
    ]);
    if (byEmail.error || byPhone.error) return false;
    return Math.max(byEmail.count ?? 0, byPhone.count ?? 0) >= 2;
  } catch {
    return false; // never block a real customer because the check failed
  }
}
