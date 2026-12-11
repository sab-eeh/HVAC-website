import { createFileRoute, notFound } from "@tanstack/react-router";
import TownPage from "../pages/TownPage";
import { getTown } from "../data/towns";
import { pageHead, townSchemas } from "../lib/seo";

export const Route = createFileRoute("/service-areas/$town")({
  beforeLoad: ({ params }) => {
    if (!getTown(params.town)) throw notFound();
  },
  head: ({ params }) => {
    const town = getTown(params.town);
    if (!town) {
      return { meta: [{ title: "Area not found" }, { name: "robots", content: "noindex" }] };
    }
    const path = `/service-areas/${town.slug}`;
    return {
      ...pageHead({ title: town.title, description: town.metaDescription, path }),
      scripts: townSchemas(town, path).map((schema) => ({
        type: "application/ld+json",
        children: JSON.stringify(schema),
      })),
    };
  },
  component: RouteComponent,
});

function RouteComponent() {
  const { town } = Route.useParams();
  return <TownPage slug={town} />;
}
