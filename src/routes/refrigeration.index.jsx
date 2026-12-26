import { createFileRoute } from "@tanstack/react-router";
import ServiceCategoryPage from "../pages/ServiceCategoryPage";
import { getCategory } from "../data/services";
import { pageHead } from "../lib/seo";

const cat = getCategory("refrigeration");
const title = "Commercial Refrigeration Repair in Elgin, IL | Advance Thermo Care";
const description =
  "Walk-in cooler, commercial freezer and refrigerator repair in Elgin, Pingree Grove and nearby IL towns, plus condenser and evaporator service.";

export const Route = createFileRoute("/refrigeration/")({
  head: () => pageHead({ title, description, path: "/refrigeration" }),
  component: () => <ServiceCategoryPage categorySlug="refrigeration" />,
});
