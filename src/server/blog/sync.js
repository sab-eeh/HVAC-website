// Imports articles from the Soro RSS feed into the blog_posts table.
//
// Rules that keep the blog stable:
// - An article is identified by its feed GUID. Re-running the import never creates duplicates.
// - Once an article has a URL (slug), the URL never changes, even if the title changes,
//   so links shared and indexed by Google keep working.
// - Edits made in Soro (title, text, image) are picked up on the next import.
// - Articles that drop out of the feed stay on the site. To remove one, set hidden = true in Supabase.

import { getSupabaseServerClient } from "../contact/supabase";
import { parseFeed, normalizeItems } from "./feed.js";
import { sanitizeArticleHtml } from "./sanitize.js";

const FEED_TIMEOUT_MS = 15000;
const MAX_ITEMS = 100;
const AUTO_SYNC_EVERY_HOURS = 6;

function siteHost() {
  try {
    return new URL(process.env.VITE_SITE_URL || "https://www.advancethermocare.com").host.replace(
      /^www\./,
      "",
    );
  } catch {
    return "advancethermocare.com";
  }
}

export function feedUrl() {
  return (process.env.SORO_RSS_URL || "").trim();
}

async function fetchFeedText(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FEED_TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        accept:
          "application/rss+xml, application/atom+xml, application/feed+json, application/xml, text/xml, */*",
        "user-agent": "AdvanceThermoCareBlogImporter/1.0 (+https://www.advancethermocare.com)",
      },
    });
    if (!res.ok) throw new Error(`Feed request failed with HTTP ${res.status}`);
    return await res.text();
  } finally {
    clearTimeout(timer);
  }
}

function uniqueSlug(base, taken) {
  let slug = base;
  for (let n = 2; taken.has(slug); n++) slug = `${base}-${n}`;
  taken.add(slug);
  return slug;
}

async function logRun(db, run) {
  const { error } = await db.from("blog_sync_runs").insert(run);
  if (error) console.error("Blog sync log failed", error.message);
}

/**
 * Run one import. Returns a summary; never throws.
 * @param {"cron"|"manual"|"auto"} trigger
 */
export async function syncBlogFromFeed(trigger = "manual") {
  const url = feedUrl();
  const summary = { ok: false, trigger, items_in_feed: 0, inserted: 0, updated: 0, error: null };

  if (!url) {
    summary.error = "SORO_RSS_URL is not set in the Vercel environment variables";
    return summary;
  }

  let db;
  try {
    db = getSupabaseServerClient();
  } catch (e) {
    summary.error = "Supabase is not configured (SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY)";
    return summary;
  }

  try {
    const items = normalizeItems(parseFeed(await fetchFeedText(url))).slice(0, MAX_ITEMS);
    summary.items_in_feed = items.length;

    if (items.length) {
      const guids = items.map((i) => i.guid);
      const { data: existing, error: readError } = await db
        .from("blog_posts")
        .select("id, guid, slug, title, excerpt, content_html, image_url, published_at")
        .in("guid", guids);
      if (readError) throw new Error(`Reading blog_posts failed: ${readError.message}`);
      const byGuid = new Map((existing ?? []).map((row) => [row.guid, row]));

      const newSlugs = items.filter((i) => !byGuid.has(i.guid)).map((i) => i.slug);
      const taken = new Set();
      if (newSlugs.length) {
        const candidates = [
          ...new Set(
            newSlugs.flatMap((s) => [s, ...Array.from({ length: 5 }, (_, k) => `${s}-${k + 2}`)]),
          ),
        ];
        const { data: clash, error: slugError } = await db
          .from("blog_posts")
          .select("slug")
          .in("slug", candidates);
        if (slugError) throw new Error(`Reading slugs failed: ${slugError.message}`);
        for (const row of clash ?? []) taken.add(row.slug);
      }

      const host = siteHost();
      for (const item of items) {
        const record = {
          title: item.title,
          excerpt: item.excerpt,
          content_html: sanitizeArticleHtml(item.content_html, {
            siteHost: host,
            featuredImage: item.image_url,
            title: item.title,
          }),
          image_url: item.image_url,
          source_url: item.source_url,
          published_at: item.published_at,
        };
        const current = byGuid.get(item.guid);

        if (!current) {
          const { error } = await db
            .from("blog_posts")
            .insert({ ...record, guid: item.guid, slug: uniqueSlug(item.slug, taken) });
          if (error) throw new Error(`Saving "${item.title}" failed: ${error.message}`);
          summary.inserted++;
          continue;
        }

        const changed = ["title", "excerpt", "content_html", "image_url"].some(
          (k) => (current[k] ?? null) !== (record[k] ?? null),
        );
        if (changed) {
          // Keep the original publish date and URL; only refresh the content.
          const { published_at: _keepDate, ...update } = record;
          const { error } = await db
            .from("blog_posts")
            .update({ ...update, updated_at: new Date().toISOString() })
            .eq("id", current.id);
          if (error) throw new Error(`Updating "${item.title}" failed: ${error.message}`);
          summary.updated++;
        }
      }
    }

    summary.ok = true;
  } catch (e) {
    summary.error =
      e?.name === "AbortError" ? "The feed took too long to respond" : String(e?.message ?? e);
    console.error("Blog sync failed", summary.error);
  }

  await logRun(db, {
    trigger,
    ok: summary.ok,
    items_in_feed: summary.items_in_feed,
    inserted: summary.inserted,
    updated: summary.updated,
    error: summary.error,
  });
  return summary;
}

/**
 * Safety net in case the daily scheduled import does not run: when someone opens
 * the blog and the last import is older than a few hours, import first.
 * Waits at most a few seconds so visitors are never stuck.
 */
export async function autoSyncIfStale() {
  if (!feedUrl()) return;
  try {
    const db = getSupabaseServerClient();
    const { data } = await db
      .from("blog_sync_runs")
      .select("ran_at")
      .order("ran_at", { ascending: false })
      .limit(1)
      .maybeSingle();
    const last = data?.ran_at ? new Date(data.ran_at).getTime() : 0;
    if (Date.now() - last < AUTO_SYNC_EVERY_HOURS * 3600 * 1000) return;
    await Promise.race([
      syncBlogFromFeed("auto"),
      new Promise((resolve) => setTimeout(resolve, 6000)),
    ]);
  } catch (e) {
    console.error("Blog auto sync skipped", e?.message ?? e);
  }
}
