import { createFileRoute } from "@tanstack/react-router";
import ServiceCategoryPage from "../pages/ServiceCategoryPage";
import { getCategory } from "../data/services";
import { pageHead } from "../lib/seo";

const cat = getCategory("hvac");
const title = "Heating & Cooling Services in Pingree Grove | Advance Thermo Care";
const description =
  "Furnace and AC repair, tune-ups and replacement, plus heat pump, ductwork and thermostat service in Pingree Grove, Elgin, Hampshire and Huntley, IL.";

export const Route = createFileRoute("/hvac/")({
  head: () => pageHead({ title, description, path: "/hvac" }),
  component: () => <ServiceCategoryPage categorySlug="hvac" />,
});
