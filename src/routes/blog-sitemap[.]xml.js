import { createFileRoute } from "@tanstack/react-router";

// https://www.advancethermocare.com/blog-sitemap.xml
// Lists every published article so Google finds new ones quickly.
// Submit this URL once in Google Search Console (Sitemaps).

const SITE = "https://www.advancethermocare.com";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export const Route = createFileRoute("/blog-sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        let entries = [];
        try {
          const [{ getSitemapEntries }, { autoSyncIfStale }] = await Promise.all([
            import("../server/blog/posts"),
            import("../server/blog/sync.js"),
          ]);
          await autoSyncIfStale();
          entries = await getSitemapEntries();
        } catch (e) {
          console.error("Blog sitemap data unavailable", e?.message ?? e);
        }
        const urls = [
          entries.length
            ? `  <url><loc>${SITE}/blog</loc><lastmod>${new Date(entries[0].updated_at || entries[0].published_at).toISOString()}</lastmod></url>`
            : "",
          ...entries.map(
            (e) =>
              `  <url><loc>${SITE}/blog/${esc(e.slug)}</loc><lastmod>${new Date(e.updated_at || e.published_at).toISOString()}</lastmod></url>`,
          ),
        ].filter(Boolean);
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
        return new Response(xml, {
          headers: {
            "content-type": "application/xml; charset=utf-8",
            "cache-control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
