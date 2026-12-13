import { createFileRoute, notFound } from "@tanstack/react-router";
import BlogPostPage from "../pages/BlogPostPage";
import { fetchBlogPost } from "../lib/blog";
import { blogPostSchemas, pageHead } from "../lib/seo";

const META_DESCRIPTION_MAX = 155;

function metaDescription(text, fallback) {
  const t = (text || fallback || "").trim();
  if (t.length <= META_DESCRIPTION_MAX) return t;
  const cut = t.slice(0, META_DESCRIPTION_MAX - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ") > 100 ? cut.lastIndexOf(" ") : cut.length).replace(/[\s,;:.]+$/, "")}…`;
}

export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ params }) => {
    const data = await fetchBlogPost({ data: { slug: params.slug } });
    if (!data.post) throw notFound();
    return data;
  },
  head: ({ loaderData, params }) => {
    const post = loaderData?.post;
    if (!post)
      return { meta: [{ title: "Article not found" }, { name: "robots", content: "noindex" }] };
    const path = `/blog/${params.slug}`;
    const head = pageHead({
      title: `${post.title} | Advance Thermo Care`,
      description: metaDescription(post.excerpt, post.title),
      path,
      type: "article",
      image: post.image_url || undefined,
    });
    return {
      ...head,
      meta: [
        ...head.meta,
        { property: "article:published_time", content: post.published_at },
        { property: "article:modified_time", content: post.updated_at || post.published_at },
      ],
      scripts: blogPostSchemas(post, path).map((schema) => ({
        type: "application/ld+json",
        children: JSON.stringify(schema),
      })),
    };
  },
  component: RouteComponent,
});

function RouteComponent() {
  const { post, recent } = Route.useLoaderData();
  return <BlogPostPage post={post} recent={recent} />;
}
