// Spam checks for the contact form. Each check returns a short reason, or null.
// A request flagged as spam is dropped silently: nothing is saved, no email is
// sent to the owner, and no confirmation goes to the email address in the form
// (bots often use someone else's address). The bot still gets a normal
// "success" answer, so it has no signal to adapt to.

const MIN_FILL_MS = 3000; // a person can't fill the form in under 3 seconds
const MAX_FILL_MS = 24 * 60 * 60 * 1000;

/**
 * @param {object} data validated form data (camelCase, as sent by the form)
 * @returns {string|null} why the request looks automated, or null if it looks real
 */
export function spamReason(data) {
  // 1. Honeypot: a field hidden from people. Only bots fill it in.
  if (data.website && String(data.website).trim() !== "") return "honeypot";

  // 2. Time on the form. Missing means the form page was never loaded (a direct post).
  const elapsed = Number(data.elapsedMs);
  if (!Number.isFinite(elapsed)) return "no-timer";
  if (elapsed < MIN_FILL_MS) return "too-fast";
  if (elapsed > MAX_FILL_MS) return "stale-form";

  // 3. Random-letter names such as "YNAqCBOQciXqGzyIBJUb".
  if (looksRandom(data.name)) return "random-name";

  // 4. Messages stuffed with links are almost always spam.
  const links = (String(data.message ?? "").match(/https?:\/\/|www\./gi) ?? []).length;
  if (links >= 2) return "links-in-message";

  return null;
}

/** True for a ZIP code outside Illinois (600xx–629xx). */
export function isOutsideIllinois(zipCode) {
  const prefix = Number(String(zipCode ?? "").slice(0, 3));
  return !(prefix >= 600 && prefix <= 629);
}

function looksRandom(name) {
  const text = String(name ?? "").trim();
  if (!text) return false;
  return text.split(/\s+/).some((word) => {
    if (word.length < 10) return false;
    const innerCaps = (word.slice(1).match(/[A-Z]/g) ?? []).length;
    const caseSwitches = (word.match(/[a-z][A-Z]|[A-Z][a-z]/g) ?? []).length;
    const vowels = (word.match(/[aeiouy]/gi) ?? []).length;
    return innerCaps >= 3 || caseSwitches >= 5 || vowels / word.length < 0.15;
  });
}
