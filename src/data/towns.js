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
    title: "HVAC & Refrigeration Repair in Elgin, IL | Advance Thermo Care",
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
    title: "Heating & AC Repair in Gilberts, IL | Advance Thermo Care",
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
    title: "Appliance & HVAC Repair in St. Charles, IL | Advance Thermo Care",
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
  {
    slug: "algonquin-il",
    name: "Algonquin",
    state: "IL",
    county: "McHenry and Kane Counties",
    zips: ["60102"],
    title: "Furnace & AC Repair in Algonquin, IL | Advance Thermo Care",
    metaDescription:
      "Furnace, AC, heat pump and high-end appliance repair in Algonquin, IL, on both sides of the Fox River. Local technicians from nearby Pingree Grove.",
    heading: "Furnace, AC & Appliance Repair in Algonquin, IL",
    intro:
      "Algonquin sits on both sides of the Fox River, in McHenry and Kane counties, a short drive from our Pingree Grove base. We repair furnaces, air conditioners, heat pumps and premium kitchen appliances for Algonquin homes on both sides of the river.",
    body: [
      "Algonquin has a wide mix of homes, from older houses near the river and the historic downtown to large subdivisions along the Randall Road corridor. That means we see everything from aging furnaces that need careful safety checks to newer high-efficiency systems with control boards, inducer motors and condensate problems. Whatever the age of your system, we find the real cause before recommending a repair.",
      "Many larger Algonquin homes also have two-story layouts where the upstairs runs hot in summer and cold in winter. Along with repairs, we can check airflow and ductwork so every floor stays comfortable.",
    ],
    localFocus: [
      "High-efficiency furnace repairs: igniters, flame sensors, inducer motors and condensate drains",
      "AC repair and replacement for larger two-story homes",
      "Upstairs hot and cold spots: airflow and ductwork checks",
      "Sub-Zero, Wolf and Viking repair in remodeled kitchens",
    ],
    faqs: [
      {
        q: "Do you serve both sides of Algonquin?",
        a: "Yes. We serve Algonquin on both the McHenry County and Kane County sides of the Fox River, ZIP code 60102.",
      },
      {
        q: "My upstairs is always warmer than downstairs. Can you fix that?",
        a: "Often, yes. Uneven temperatures usually come from airflow, duct or return problems rather than the furnace or AC itself. We check the system and explain what will actually help.",
      },
      {
        q: "Can you repair a high-efficiency furnace?",
        a: "Yes. We repair high-efficiency furnaces, including igniter, flame sensor, inducer motor, pressure switch and condensate drain problems.",
      },
    ],
    nearby: ["lake-in-the-hills-il", "carpentersville-il", "huntley-il"],
  },
  {
    slug: "lake-in-the-hills-il",
    name: "Lake in the Hills",
    state: "IL",
    county: "McHenry County",
    zips: ["60156"],
    title: "Furnace & AC Repair in Lake in the Hills, IL | Advance Thermo Care",
    metaDescription:
      "Furnace, AC, heat pump and thermostat repair in Lake in the Hills, IL. Honest repair-or-replace advice for aging systems from a nearby Pingree Grove company.",
    heading: "Furnace & AC Repair in Lake in the Hills, IL",
    intro:
      "Lake in the Hills is in McHenry County, between Algonquin and Huntley, and an easy drive from our Pingree Grove base. We repair furnaces, air conditioners, heat pumps and thermostats for homes throughout the village.",
    body: [
      "A large share of Lake in the Hills homes were built during the village's big growth years, and many of them still have their first or second furnace and air conditioner. Systems at that age commonly need new igniters, capacitors, blower motors and control boards, and some are reaching the point where a replacement makes more sense than another repair. We give you the honest numbers for both so you can decide.",
      "We also help homeowners upgrading to smart thermostats. Older systems often need a C-wire or a different setup before a new thermostat will work properly, and we make sure it is wired and set up correctly the first time.",
    ],
    localFocus: [
      "Repair-or-replace advice for original furnaces and AC units",
      "Capacitor, contactor and blower motor repairs",
      "Smart thermostat installation, including C-wire setup",
      "Annual furnace and AC tune-ups",
    ],
    faqs: [
      {
        q: "Do you service homes in Lake in the Hills?",
        a: "Yes. We serve all of Lake in the Hills, ZIP code 60156, for furnace, AC, heat pump and thermostat repair.",
      },
      {
        q: "Is it worth repairing an older air conditioner?",
        a: "It depends on the age and the repair. A capacitor or contactor is usually worth fixing; a failed compressor on an old system often is not. We explain both options before any work starts.",
      },
      {
        q: "Can you install a smart thermostat on my older system?",
        a: "Usually, yes. Some older systems need a C-wire or an adapter first. We check compatibility and set everything up so it works with your furnace and AC.",
      },
    ],
    nearby: ["algonquin-il", "huntley-il", "carpentersville-il"],
  },
  {
    slug: "carpentersville-il",
    name: "Carpentersville",
    state: "IL",
    county: "Kane County",
    zips: ["60110"],
    title: "HVAC & Appliance Repair in Carpentersville, IL | Advance Thermo Care",
    metaDescription:
      "Furnace, AC, heat pump and appliance repair in Carpentersville, IL, for older homes near the Fox River and newer ones out west. Call (708) 981-9065.",
    heading: "Heating, AC & Appliance Repair in Carpentersville, IL",
    intro:
      "Carpentersville runs along the Fox River in Kane County, just east of our Pingree Grove base. We repair furnaces, air conditioners, heat pumps, refrigerators and kitchen appliances for Carpentersville homes and businesses.",
    body: [
      "Carpentersville has some of the area's older neighborhoods, including homes in Meadowdale that date back to the 1950s, alongside much newer subdivisions on the west side. Older homes often have aging furnaces, undersized ductwork and wiring that needs attention when equipment is replaced, while newer homes tend to need repairs on builder-grade systems that are now wearing out. We work on both.",
      "When an older furnace or AC needs replacing, we size the new system for your home with a proper load calculation instead of simply matching the old unit, so it heats and cools evenly and does not cycle on and off.",
    ],
    localFocus: [
      "Furnace safety checks and repairs on older systems",
      "Replacement sizing with a load calculation for older homes",
      "AC repair and replacement for newer subdivisions",
      "Refrigerator and kitchen appliance repair",
    ],
    faqs: [
      {
        q: "Do you work on older homes in Carpentersville?",
        a: "Yes. We repair and replace furnaces and air conditioners in older Carpentersville homes, including checking the ductwork and venting that older systems rely on.",
      },
      {
        q: "Do you serve all of Carpentersville?",
        a: "Yes. We serve Carpentersville, ZIP code 60110, on both the river side and the newer west side.",
      },
      {
        q: "My furnace is very old. Is it safe?",
        a: "An old furnace is not automatically unsafe, but it should be inspected, especially the heat exchanger, venting and safety controls. We check these and tell you honestly what we find.",
      },
    ],
    nearby: ["algonquin-il", "elgin-il", "gilberts-il"],
  },
  {
    slug: "south-elgin-il",
    name: "South Elgin",
    state: "IL",
    county: "Kane County",
    zips: ["60177"],
    title: "HVAC & Appliance Repair in South Elgin, IL | Advance Thermo Care",
    metaDescription:
      "Furnace, AC, heat pump, thermostat and appliance repair in South Elgin, IL. Local technicians from nearby Pingree Grove. Call (708) 981-9065 to schedule.",
    heading: "HVAC & Appliance Repair in South Elgin, IL",
    intro:
      "South Elgin sits along the Fox River in Kane County, between Elgin and St. Charles. We repair furnaces, air conditioners, heat pumps, thermostats and kitchen appliances for homes throughout the village.",
    body: [
      "South Elgin has grown a lot over the last few decades, and many of its subdivisions now have furnaces and air conditioners that are 15 to 25 years old. That is the age when igniters, flame sensors, capacitors and blower motors commonly fail, and when homeowners start weighing repair against replacement. We explain what failed, what it costs to fix, and when a new system makes more sense.",
      "Because South Elgin is between Elgin and St. Charles, it fits naturally into our regular routes across the Fox Valley. Call during business hours and we will let you know the earliest time we can get there.",
    ],
    localFocus: [
      "Furnace and AC repairs on 15–25 year old systems",
      "Honest repair-or-replace estimates",
      "Heat pump and thermostat service",
      "Refrigerator and kitchen appliance repair",
    ],
    faqs: [
      {
        q: "Do you serve South Elgin, IL?",
        a: "Yes. We serve South Elgin, ZIP code 60177, for furnace, AC, heat pump, thermostat and appliance repair.",
      },
      {
        q: "How soon can you get to South Elgin?",
        a: "Same-day service is often available during business hours. Call (708) 981-9065 and we will tell you the earliest time we can come out.",
      },
      {
        q: "Do you do furnace tune-ups in South Elgin?",
        a: "Yes. A yearly tune-up in early fall catches worn parts before the first cold night and keeps the furnace running efficiently.",
      },
    ],
    nearby: ["elgin-il", "st-charles-il", "geneva-il"],
  },
  {
    slug: "geneva-il",
    name: "Geneva",
    state: "IL",
    county: "Kane County",
    zips: ["60134"],
    title: "Appliance & HVAC Repair in Geneva, IL | Advance Thermo Care",
    metaDescription:
      "Sub-Zero, Wolf and Viking repair, furnace and AC service, and restaurant refrigeration repair in Geneva, IL, the Kane County seat. Call (708) 981-9065.",
    heading: "Appliance, HVAC & Refrigeration Repair in Geneva, IL",
    intro:
      "Geneva is the Kane County seat, on the Fox River just south of St. Charles. We repair premium kitchen appliances, furnaces and air conditioners for Geneva homes, and refrigeration equipment for local restaurants and shops.",
    body: [
      "Geneva has many older and historic homes as well as newer neighborhoods, and a lot of updated kitchens with built-in and professional-style appliances. We repair Sub-Zero, Wolf, Viking, Thermador and KitchenAid equipment, from cooling problems on built-in refrigerators to igniter and control faults on ranges and ovens.",
      "Downtown Geneva, around Third Street, has a busy mix of restaurants and food shops. We service walk-in coolers, freezers and reach-in refrigerators for those businesses, and we handle furnace and AC repairs for homes across Geneva.",
    ],
    localFocus: [
      "Sub-Zero and built-in refrigerator repair",
      "Wolf, Viking and Thermador range and oven repair",
      "Walk-in cooler and freezer service for downtown restaurants",
      "Furnace and AC repair in older and newer homes",
    ],
    faqs: [
      {
        q: "Do you repair Sub-Zero and Wolf appliances in Geneva?",
        a: "Yes. We repair Sub-Zero refrigerators and Wolf ranges and ovens in Geneva, along with Viking, Thermador and KitchenAid.",
      },
      {
        q: "Do you service restaurant refrigeration in downtown Geneva?",
        a: "Yes. We repair and maintain walk-in coolers, freezers and reach-in units for Geneva restaurants and food businesses, by appointment during business hours.",
      },
      {
        q: "Do you serve all of Geneva?",
        a: "Yes. We serve Geneva, ZIP code 60134, for appliance, heating, cooling and refrigeration repair.",
      },
    ],
    nearby: ["st-charles-il", "south-elgin-il", "elgin-il"],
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
