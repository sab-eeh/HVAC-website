import { createFileRoute } from "@tanstack/react-router";
import ServiceCategoryPage from "../pages/ServiceCategoryPage";
import { getCategory } from "../data/services";
import { pageHead } from "../lib/seo";

const cat = getCategory("high-end-appliances");
const title =
  "Appliance Repair in Pingree Grove, IL: Washer, Dryer, Oven & More | Advance Thermo Care";
const description =
  "Refrigerator, washer, dryer, oven, dishwasher and microwave repair in Pingree Grove, Hampshire and nearby Illinois towns, plus Sub-Zero, Viking, Wolf and Thermador.";

export const Route = createFileRoute("/high-end-appliances/")({
  head: () => pageHead({ title, description, path: "/high-end-appliances" }),
  component: () => <ServiceCategoryPage categorySlug="high-end-appliances" />,
});
