// Town (service area) pages. Each town gets its own page at /service-areas/<slug>.
// Keep the content of each town unique: Google ignores pages that only swap the town name.

export const towns = [
  {
    slug: "hampshire-il",
    name: "Hampshire",
    state: "IL",
    county: "Kane County",
    zips: ["60140"],
    title: "HVAC & Appliance Repair in Hampshire, IL | Advance Thermo Care",
    metaDescription:
      "Furnace, AC, heat pump, refrigeration and high-end appliance repair in Hampshire, IL. Local technicians from neighboring Pingree Grove. Call 708 981 9065.",
    heading: "HVAC & Appliance Repair in Hampshire, IL",
    intro:
      "Hampshire is right next door to our Pingree Grove base, which makes it one of the easiest towns for us to reach. We repair furnaces, air conditioners, heat pumps, refrigeration equipment and premium kitchen appliances for homes and businesses across Hampshire.",
    body: [
      "Many Hampshire homes were built in the newer subdivisions that went up over the last twenty years. Those homes are now reaching the age where original furnaces, AC condensers and blower motors start to wear out, and where a missed annual tune-up turns into a no-heat or no-cool call. We diagnose the actual cause, explain your repair-or-replace options in plain numbers, and fix it right the first time.",
      "Because we are close by, Hampshire customers can usually get a technician scheduled quickly during business hours. Tell us the problem when you call and we will bring the parts most likely to be needed.",
    ],
    localFocus: [
      "Furnace igniter, flame sensor and inducer motor repairs on 15–20 year old builder-grade systems",
      "AC condenser and capacitor failures during summer heat waves",
      "Heat pump defrost and auxiliary-heat problems in all-electric homes",
      "Ductwork balancing for upstairs rooms that run hot or cold",
    ],
    faqs: [
      {
        q: "Do you service homes in Hampshire, IL?",
        a: "Yes. Hampshire borders Pingree Grove, where we are based, so it is part of our primary service area for HVAC, refrigeration and appliance repair.",
      },
      {
        q: "How soon can a technician get to Hampshire?",
        a: "Because we are next door, we can often schedule Hampshire calls quickly during business hours. Call 708 981 9065 to check today's availability.",
      },
      {
        q: "My furnace is about 20 years old. Should I repair it or replace it?",
        a: "It depends on the repair. If the repair costs more than roughly a third of a new system on a furnace that old, replacement usually makes more sense. We give you both numbers so you can decide.",
      },
    ],
    nearby: ["pingree-grove-il", "gilberts-il", "huntley-il"],
  },
  {
    slug: "huntley-il",
    name: "Huntley",
    state: "IL",
    county: "McHenry and Kane Counties",
    zips: ["60142"],
    title: "Furnace, AC & Appliance Repair in Huntley, IL | Advance Thermo Care",
    metaDescription:
      "Heating, cooling, refrigeration and Sub-Zero, Viking and Wolf appliance repair in Huntley, IL. Honest diagnostics and clear pricing. Call 708 981 9065.",
    heading: "Furnace, AC & Appliance Repair in Huntley, IL",
    intro:
      "Advance Thermo Care serves homeowners and businesses throughout Huntley with furnace and air conditioning repair, heat pump service, commercial refrigeration and high-end appliance repair.",
    body: [
      "Huntley has a large number of homeowners who want their heating and cooling to simply work, including many retirees in communities such as Sun City. For those customers we focus on dependable repairs, clear explanations and preventive maintenance that catches small problems before they become a cold night without heat.",
      "Huntley also has plenty of newer kitchens with built-in refrigeration and pro-style ranges. Our technicians service premium brands including Sub-Zero, Viking, Thermador, Wolf and KitchenAid, so you do not need a separate company for your appliances.",
    ],
    localFocus: [
      "Annual furnace and AC maintenance for homeowners who want fewer surprises",
      "Thermostat replacement and setup, including smart thermostats",
      "Sub-Zero and built-in refrigerator cooling and sealed-system problems",
      "Walk-in cooler and reach-in refrigeration service for local restaurants and shops",
    ],
    faqs: [
      {
        q: "Do you work in Huntley's Sun City community?",
        a: "Yes. We serve homes across Huntley, including Sun City. Call to schedule furnace, AC, heat pump or appliance service.",
      },
      {
        q: "Do you repair Sub-Zero and Wolf appliances in Huntley?",
        a: "Yes. We repair high-end appliances including Sub-Zero, Viking, Thermador, Wolf and KitchenAid in Huntley homes.",
      },
      {
        q: "How often should my furnace and AC be serviced?",
        a: "Once a year each is ideal: the furnace in early fall and the air conditioner in spring, before the heavy-use season starts.",
      },
    ],
    nearby: ["pingree-grove-il", "hampshire-il", "gilberts-il"],
  },
  {
    slug: "elgin-il",
    name: "Elgin",
    state: "IL",
    county: "Kane and Cook Counties",
    zips: ["60120", "60123", "60124"],
    title: "HVAC Repair & Commercial Refrigeration in Elgin, IL | Advance Thermo Care",
    metaDescription:
      "Furnace, air conditioning and commercial refrigeration repair in Elgin, IL, including walk-in coolers. Serving homes and businesses. Call 708 981 9065.",
    heading: "HVAC Repair & Commercial Refrigeration in Elgin, IL",
    intro:
      "Elgin is the largest city in our service area, with everything from historic homes near downtown to newer subdivisions on the west side and a busy restaurant and business community. Advance Thermo Care handles all of it: residential heating and cooling, commercial refrigeration and premium appliance repair.",
    body: [
      "Older Elgin homes often have equipment and ductwork that has been added to and patched over the decades. We take the time to trace airflow and electrical problems back to the real cause instead of just swapping parts, and we will tell you honestly when an older system is worth repairing.",
      "For Elgin restaurants, groceries and food businesses, refrigeration failures cost money by the hour. We service walk-in coolers and freezers, condensers, evaporators and reach-in units, and we look for warning signs during maintenance so problems are caught before product is lost.",
    ],
    localFocus: [
      "Walk-in cooler and freezer repair for restaurants and food businesses",
      "Condenser and evaporator cleaning and repair",
      "Furnace and AC repair in older homes with mixed or aging ductwork",
      "Heat pump and ductless system troubleshooting",
    ],
    faqs: [
      {
        q: "Which Elgin ZIP codes do you serve?",
        a: "We serve all of Elgin, including 60120, 60123 and 60124. Call to confirm scheduling for your address.",
      },
      {
        q: "Do you repair walk-in coolers for Elgin businesses?",
        a: "Yes. We repair and maintain walk-in coolers and freezers, condensers, evaporators and other commercial refrigeration equipment for Elgin businesses.",
      },
      {
        q: "Can you work on HVAC systems in older Elgin homes?",
        a: "Yes. We regularly diagnose heating and cooling problems in older homes, including airflow and ductwork issues, and give honest repair-or-replace advice.",
      },
    ],
    nearby: ["gilberts-il", "st-charles-il", "pingree-grove-il"],
  },
  {
    slug: "gilberts-il",
    name: "Gilberts",
    state: "IL",
    county: "Kane County",
    zips: ["60136"],
    title: "Heating & Air Conditioning Repair in Gilberts, IL | Advance Thermo Care",
    metaDescription:
      "Furnace, AC, heat pump and appliance repair in Gilberts, IL from a local Pingree Grove company. Reliable diagnostics and repairs. Call 708 981 9065.",
    heading: "Heating & Air Conditioning Repair in Gilberts, IL",
    intro:
      "Gilberts sits just next to Pingree Grove, so our technicians are in the area every week. We repair and maintain furnaces, air conditioners, heat pumps and thermostats, along with refrigeration and high-end kitchen appliances.",
    body: [
      "Most Gilberts homes are newer construction with forced-air furnaces, central air and builder-installed thermostats. As that equipment ages, the most common calls we see are failed igniters and flame sensors in winter, and failed capacitors and dirty coils in summer. These are quick fixes when they are diagnosed correctly.",
      "Families in Gilberts also ask us about uneven temperatures between floors. We check duct sizing, dampers and return air before recommending anything, because the fix is often simpler than replacing equipment.",
    ],
    localFocus: [
      "No-heat calls: igniters, flame sensors, pressure switches and control boards",
      "AC not cooling: capacitors, contactors, refrigerant leaks and dirty coils",
      "Hot and cold rooms between floors in two-story homes",
      "Smart thermostat installation and wiring",
    ],
    faqs: [
      {
        q: "Are you close to Gilberts, IL?",
        a: "Yes. We are based in neighboring Pingree Grove, so Gilberts is part of our primary service area.",
      },
      {
        q: "Why is my upstairs so much hotter than downstairs?",
        a: "It is usually an airflow problem: duct sizing, closed or missing dampers, or not enough return air upstairs. We diagnose the cause before recommending a fix.",
      },
      {
        q: "Do you install smart thermostats in Gilberts?",
        a: "Yes. We install and set up smart and programmable thermostats and check that they are wired correctly for your system.",
      },
    ],
    nearby: ["pingree-grove-il", "hampshire-il", "elgin-il"],
  },
  {
    slug: "st-charles-il",
    name: "St. Charles",
    state: "IL",
    county: "Kane County",
    zips: ["60174", "60175"],
    title: "High-End Appliance & HVAC Repair in St. Charles, IL | Advance Thermo Care",
    metaDescription:
      "Sub-Zero, Viking, Thermador and Wolf repair plus furnace, AC and commercial refrigeration service in St. Charles, IL. Call 708 981 9065.",
    heading: "High-End Appliance & HVAC Repair in St. Charles, IL",
    intro:
      "St. Charles homeowners and businesses call Advance Thermo Care for premium appliance repair, heating and cooling service and commercial refrigeration along the Fox River and throughout the city.",
    body: [
      "Many St. Charles kitchens have built-in and professional-style appliances that general repair companies will not touch. Our technicians repair Sub-Zero, Viking, Thermador, Wolf, KitchenAid and Miele equipment, including cooling problems, sealed-system issues, igniters and control faults.",
      "St. Charles also has a busy downtown dining scene. We support restaurants and food businesses with walk-in cooler, freezer and reach-in refrigeration service, and we handle the HVAC side for homes across the city as well.",
    ],
    localFocus: [
      "Sub-Zero and built-in refrigerator repair, including sealed-system diagnosis",
      "Wolf, Viking and Thermador range, oven and cooktop repair",
      "Wine cooler and under-counter refrigeration service",
      "Commercial refrigeration for restaurants and food businesses",
    ],
    faqs: [
      {
        q: "Do you repair Sub-Zero refrigerators in St. Charles?",
        a: "Yes. We repair Sub-Zero built-in and column refrigerators in St. Charles, including cooling and sealed-system problems.",
      },
      {
        q: "Which St. Charles ZIP codes do you cover?",
        a: "We serve St. Charles 60174 and 60175. Call to confirm scheduling for your address.",
      },
      {
        q: "Do you service restaurant refrigeration in downtown St. Charles?",
        a: "Yes. We repair and maintain walk-in coolers, freezers and reach-in units for St. Charles restaurants and food businesses.",
      },
    ],
    nearby: ["elgin-il", "gilberts-il", "pingree-grove-il"],
  },
];

// Pingree Grove is the home base. It has no separate town page: links point to the main service-areas page.
export const townLinkFor = (slug) => {
  if (slug === "pingree-grove-il") return { label: "Pingree Grove", to: "/service-areas" };
  const t = towns.find((x) => x.slug === slug);
  return t ? { label: t.name, to: "/service-areas/$town", params: { town: t.slug } } : null;
};

export const getTown = (slug) => towns.find((t) => t.slug === slug);

export default towns;
