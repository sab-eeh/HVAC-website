// Search titles and descriptions for each service page, chosen from local keyword research
// (what people in the service area type into Google, and how competing pages are titled).
// These change only the Google title and description, not the text shown on the page.
// Keep titles under about 65 characters before " | Advance Thermo Care" and descriptions
// around 140-165 characters.

const BRAND = " | Advance Thermo Care";

export const serviceSeo = {
  hvac: {
    furnaces: {
      title: `Furnace Repair & Replacement in Pingree Grove, IL${BRAND}`,
      description:
        "Furnace and heating repair, tune-ups and high-efficiency furnace replacement in Pingree Grove, Elgin, Hampshire and Huntley, IL. Honest repair-or-replace advice.",
    },
    "air-conditioners": {
      title: `AC Repair & Maintenance in Pingree Grove & Huntley, IL${BRAND}`,
      description:
        "Air conditioning repair, tune-ups and replacement in Pingree Grove, Huntley, Hampshire and Elgin, IL: cooling problems, refrigerant leaks, frozen coils and more.",
    },
    "heat-pumps-ductwork": {
      title: `Heat Pump & Ductwork Repair in Pingree Grove, IL${BRAND}`,
    },
    thermostats: {
      title: `Thermostat Installation & Repair in Elgin & Pingree Grove, IL${BRAND}`,
      description:
        "Smart and programmable thermostat installation and repair in Pingree Grove, Hampshire, Huntley and Elgin, IL, wired and set up correctly for your heating and cooling.",
    },
  },
  refrigeration: {
    "walk-in-coolers": {
      title: `Walk-In Cooler & Freezer Repair in Elgin & Pingree Grove, IL${BRAND}`,
      description:
        "Walk-in cooler and freezer repair and maintenance for restaurants and food businesses in Pingree Grove, Elgin, St. Charles and nearby towns. Call 708 981 9065.",
    },
    condenser: {
      title: `Refrigeration Condenser Repair in Pingree Grove, IL${BRAND}`,
      description:
        "Condensing unit repair, cleaning and replacement for walk-in coolers, freezers and commercial refrigeration in Pingree Grove, Elgin and nearby Illinois towns.",
    },
    evaporator: {
      title: `Evaporator Coil & Defrost Repair in Pingree Grove, IL${BRAND}`,
      description:
        "Evaporator coil, defrost and airflow repair for walk-in coolers and commercial refrigeration in Pingree Grove, Elgin, St. Charles and nearby Illinois towns.",
    },
    "free-standing-refrigerators": {
      title: `Refrigerator Repair in Pingree Grove, IL${BRAND}`,
      description:
        "Residential and commercial reach-in refrigerator repair in Pingree Grove, Hampshire, Huntley, Elgin and St. Charles, IL: cooling problems, leaks, noises and more.",
    },
    "wine-coolers": {
      title: `Wine Cooler Repair in Pingree Grove & St. Charles, IL${BRAND}`,
      description:
        "Wine cooler and wine refrigeration repair and temperature calibration for homes and restaurants in Pingree Grove, St. Charles, Elgin and nearby Illinois towns.",
    },
  },
  "high-end-appliances": {
    "sub-zero": {
      title: `Sub-Zero Refrigerator Repair in Pingree Grove & St. Charles, IL${BRAND}`,
      description:
        "Sub-Zero refrigerator and freezer repair in Pingree Grove, St. Charles, Huntley and nearby Illinois towns, for built-in and column units. Call 708 981 9065.",
    },
    viking: {
      title: `Viking Range & Oven Repair in Pingree Grove, IL${BRAND}`,
      description:
        "Viking range, oven, cooktop and refrigerator repair in Pingree Grove, St. Charles, Huntley and nearby Illinois towns. Accurate diagnostics and reliable repairs.",
    },
    thermador: {
      title: `Thermador Appliance Repair in Pingree Grove, IL${BRAND}`,
      description:
        "Thermador cooktop, oven and refrigerator repair in Pingree Grove, St. Charles, Huntley and nearby Illinois towns. Accurate diagnostics and reliable repairs.",
    },
    wolf: {
      title: `Wolf Range & Oven Repair in Pingree Grove, IL${BRAND}`,
      description:
        "Wolf range, cooktop and oven repair in Pingree Grove, St. Charles, Huntley and nearby Illinois towns. Accurate diagnostics and reliable repairs.",
    },
    kitchenaid: {
      title: `KitchenAid Appliance Repair in Pingree Grove, IL${BRAND}`,
      description:
        "KitchenAid refrigerator, oven and dishwasher repair in Pingree Grove, Hampshire, Huntley, Elgin and St. Charles, IL. Accurate diagnostics and reliable repairs.",
    },
  },
};

export const getServiceSeo = (category, slug) => serviceSeo[category]?.[slug] ?? {};
