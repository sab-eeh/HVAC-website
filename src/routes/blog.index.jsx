import { createFileRoute } from "@tanstack/react-router";
import BlogListPage from "../pages/BlogListPage";
import { fetchBlogList } from "../lib/blog";
import { noindex, pageHead } from "../lib/seo";

export const Route = createFileRoute("/blog/")({
  validateSearch: (search) => {
    const page = Number(search?.page);
    return Number.isInteger(page) && page > 1 ? { page } : {};
  },
  loaderDeps: ({ search }) => ({ page: search.page ?? 1 }),
  loader: ({ deps }) => fetchBlogList({ data: { page: deps.page } }),
  head: ({ loaderData }) => {
    const page = loaderData?.page ?? 1;
    const head = pageHead({
      title:
        page > 1
          ? `HVAC & Appliance Blog – Page ${page} | Advance Thermo Care`
          : "HVAC & Appliance Repair Blog | Advance Thermo Care",
      description:
        "Furnace, air conditioning, refrigeration and high-end appliance tips from Advance Thermo Care, serving Pingree Grove and nearby Illinois towns.",
      path: page > 1 ? `/blog?page=${page}` : "/blog",
    });
    // Keep the blog out of Google until it has articles.
    return loaderData?.posts?.length ? head : noindex(head);
  },
  component: RouteComponent,
});

function RouteComponent() {
  const data = Route.useLoaderData();
  return <BlogListPage {...data} />;
}
