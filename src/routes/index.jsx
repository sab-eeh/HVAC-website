import { createFileRoute } from "@tanstack/react-router";
import Home from "../pages/Home";
import { pageHead } from "../lib/seo";

const title =
  "HVAC & Appliance Repair in Pingree Grove, IL | Advance Thermo Care";

const description =
  "Furnace, AC, refrigeration and high-end appliance repair in Pingree Grove, Elgin, Huntley, Hampshire and St. Charles, IL. 15+ years of experience. Call 708 981 9065.";

export const Route = createFileRoute("/")({
  head: () => pageHead({ title, description }),
  component: Home,
});
