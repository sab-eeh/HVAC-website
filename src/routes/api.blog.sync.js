import { createFileRoute } from "@tanstack/react-router";

// Imports new articles from the Soro RSS feed.
// - Vercel runs it every day (see vite.config.ts) and sends "Authorization: Bearer <CRON_SECRET>".
// - You can run it by hand right after publishing in Soro by opening:
//   https://www.advancethermocare.com/api/blog/sync?key=<CRON_SECRET>

function authorized(request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  const header = request.headers.get("authorization") ?? "";
  const key = new URL(request.url).searchParams.get("key") ?? "";
  return safeEqual(header, `Bearer ${secret}`) || safeEqual(key, secret);
}

function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

const json = (body, status = 200) =>
  new Response(JSON.stringify(body, null, 2), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-robots-tag": "noindex",
    },
  });

export const Route = createFileRoute("/api/blog/sync")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        if (!process.env.CRON_SECRET)
          return json({ ok: false, error: "CRON_SECRET is not set in Vercel" }, 503);
        if (!authorized(request)) return json({ ok: false, error: "Not authorized" }, 401);
        const isCron = (request.headers.get("user-agent") ?? "").includes("vercel-cron");
        const { syncBlogFromFeed } = await import("../server/blog/sync.js");
        const summary = await syncBlogFromFeed(isCron ? "cron" : "manual");
        return json(summary, summary.ok ? 200 : 500);
      },
    },
  },
});
