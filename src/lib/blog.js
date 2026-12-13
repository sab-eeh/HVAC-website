import { createServerFn } from "@tanstack/react-start";

export const BLOG_PER_PAGE = 12;

// If the database is not set up yet (or is down), the blog shows an empty state
// instead of an error page.
async function safely(fn, fallback) {
  try {
    return await fn();
  } catch (e) {
    console.error("Blog data unavailable", e?.message ?? e);
    return fallback;
  }
}

export const fetchBlogList = createServerFn({ method: "GET" })
  .validator((data) => ({ page: Math.max(1, Math.min(1000, Number(data?.page) || 1)) }))
  .handler(async ({ data }) => {
    const [{ listPosts }, { autoSyncIfStale }] = await Promise.all([
      import("../server/blog/posts"),
      import("../server/blog/sync.js"),
    ]);
    if (data.page === 1) await autoSyncIfStale();
    const result = await safely(() => listPosts({ page: data.page, perPage: BLOG_PER_PAGE }), {
      posts: [],
      total: 0,
    });
    return { ...result, page: data.page, perPage: BLOG_PER_PAGE };
  });

export const fetchBlogPost = createServerFn({ method: "GET" })
  .validator((data) => ({
    slug: String(data?.slug ?? "")
      .toLowerCase()
      .slice(0, 120),
  }))
  .handler(async ({ data }) => {
    if (!/^[a-z0-9-]+$/.test(data.slug)) return { post: null, recent: [] };
    const { getPostBySlug, getRecentPosts } = await import("../server/blog/posts");
    const [post, recent] = await Promise.all([
      // No fallback here: if the database is down, show an error (Google retries)
      // rather than a "not found" page (Google may drop the article).
      getPostBySlug(data.slug),
      safely(() => getRecentPosts({ excludeSlug: data.slug, limit: 3 }), []),
    ]);
    return { post, recent };
  });
