// Reads published blog articles. Server only (uses the service-role key).

import { getSupabaseServerClient } from "../contact/supabase";

const LIST_FIELDS = "slug, title, excerpt, image_url, published_at";

function db() {
  return getSupabaseServerClient();
}

export async function listPosts({ page = 1, perPage = 12 } = {}) {
  const from = (page - 1) * perPage;
  const { data, error, count } = await db()
    .from("blog_posts")
    .select(LIST_FIELDS, { count: "exact" })
    .eq("hidden", false)
    .order("published_at", { ascending: false })
    .range(from, from + perPage - 1);
  if (error) throw new Error(`Loading blog posts failed: ${error.message}`);
  return { posts: data ?? [], total: count ?? 0 };
}

export async function getPostBySlug(slug) {
  const { data, error } = await db()
    .from("blog_posts")
    .select(`${LIST_FIELDS}, content_html, updated_at`)
    .eq("slug", slug)
    .eq("hidden", false)
    .maybeSingle();
  if (error) throw new Error(`Loading blog post failed: ${error.message}`);
  return data;
}

export async function getRecentPosts({ excludeSlug, limit = 3 } = {}) {
  let query = db()
    .from("blog_posts")
    .select(LIST_FIELDS)
    .eq("hidden", false)
    .order("published_at", { ascending: false })
    .limit(limit + 1);
  const { data, error } = await query;
  if (error) throw new Error(`Loading recent posts failed: ${error.message}`);
  return (data ?? []).filter((p) => p.slug !== excludeSlug).slice(0, limit);
}

export async function getSitemapEntries() {
  const { data, error } = await db()
    .from("blog_posts")
    .select("slug, published_at, updated_at")
    .eq("hidden", false)
    .order("published_at", { ascending: false })
    .limit(5000);
  if (error) throw new Error(`Loading sitemap entries failed: ${error.message}`);
  return data ?? [];
}
