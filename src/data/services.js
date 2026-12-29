import hvacImg from "../assets/hvac.jpg";
import refrigerationImg from "../assets/refrigeration.jpg";
import appliancesImg from "../assets/appliances.jpg";
import thermostatImg from "../assets/thermostat.jpg";
import detailImg from "../assets/detail.jpg";
import wineImg from "../assets/wine.jpg";
import heroImg from "../assets/hero.jpg";
import processImg from "../assets/process.jpg";

export const categories = [
  {
    slug: "hvac",
    title: "HVAC",
    label: "HVAC",

    heading: "Heating & Cooling Services in Pingree Grove, IL",
    short: "AC repair, furnace repair, heat pump service, ductwork and thermostat solutions.",
    description:
      "Need heating or cooling repair? Advance Thermo Care provides residential HVAC repair, maintenance and ductwork services in Hampshire, Pingree Grove and nearby Illinois communities. Contact us by phone or request service online. Ask about same-day appointments; availability is confirmed when you contact us.",

    image: hvacImg,
  },
  {
    slug: "refrigeration",
    label: "Commercial refrigeration",
    title: "Commercial Refrigeration Repair in Pingree Grove, IL",
    heading: "Commercial Refrigeration Repair in Pingree Grove & Elgin, IL",
    short:
      "Need commercial refrigeration repair in Pingree Grove, IL? Advance Thermo Care repairs walk-in coolers, commercial freezers, refrigerators, condensers and evaporators.",
    description:
      "Advance Thermo Care provides commercial and residential refrigeration repair in Pingree Grove, Hampshire and nearby Illinois communities. Our services include walk-in cooler repair, commercial freezer repair, commercial refrigerator repair, wine cooler service, and condenser and evaporator diagnostics. If refrigeration equipment is not holding temperature, runs constantly, leaks, makes unusual noises or develops ice buildup, our technicians can inspect the system, identify the cause and recommend the appropriate repair. Contact Advance Thermo Care to request service.",
    image: refrigerationImg,
  },
  {
    slug: "high-end-appliances",
    label: "Appliance repair",
    title: "Home Appliance Repair",

    heading: "Home Appliance Repair in Pingree Grove, IL",

    short:
      "Need home appliance repair in Pingree Grove or Hampshire, IL? Advance Thermo Care repairs refrigerators, washers, dryers, ovens, dishwashers and microwaves.",

    description:
      "Advance Thermo Care provides residential home appliance repair in Pingree Grove, Hampshire and nearby Illinois communities. We service refrigerators, washing machines, dryers, ovens, dishwashers and microwaves, as well as select premium appliances from Sub-Zero, Viking, Thermador, Wolf and KitchenAid. Our technicians diagnose appliance problems, explain the recommended repair and help restore reliable operation. Contact Advance Thermo Care to request an appliance service appointment.",
    image: appliancesImg,
  },
];

export const services = [
  // ---------------- HVAC ----------------
  {
    slug: "furnaces",
    category: "hvac",
    categoryTitle: "HVAC",
    title: "Furnace Repair in Pingree Grove, IL",
    h1: "Furnace Repair in Pingree Grove, IL",
    keyword: "furnace repair",
    card: "Furnace repair, tune-ups and replacement for gas, electric and high-efficiency systems.",
    short:
      "Need furnace repair in Pingree Grove, IL? Advance Thermo Care provides professional furnace repair, maintenance, and troubleshooting for homes in Pingree Grove and nearby areas.",
    description:
      "Need reliable furnace repair in Pingree Grove, IL? Advance Thermo Care provides professional repair and maintenance for gas, electric and high-efficiency furnaces in Pingree Grove, Hampshire and nearby Illinois communities. Our technicians diagnose common heating problems such as furnaces blowing cold air, frequent cycling, ignition failures, faulty flame sensors, airflow problems, unusual noises and system shutdowns. We inspect the system to identify the cause and recommend the appropriate repair or maintenance. Contact Advance Thermo Care to request furnace service.",
    image: heroImg,
    commonProblems: [
      "Furnace runs but blows cold air",
      "Short cycling or frequent shutdowns",
      "Failed igniter, flame sensor or inducer motor",
      "Blower noise, rattling or burning smells",
      "Cracked heat exchanger and safety lockouts",
    ],
    solutions: [
      "Full combustion and safety diagnostics",
      "Igniter, sensor, board and motor replacement",
      "Airflow correction and duct static testing",
      "Annual maintenance and tune-up plans",
      "High-efficiency furnace replacement and commissioning",
    ],
    benefits: [
      "Reliable heat through Illinois winters",
      "Lower gas usage from correct airflow and staging",
      "Safer operation with verified combustion",
      "Longer equipment life",
    ],
    faqs: [
      {
        q: "Why is my furnace blowing cold air?",
        a: "The most common causes are a dirty filter, a failed igniter or flame sensor, a tripped safety switch or a thermostat set to fan only. Check the filter and thermostat first; if it still blows cold, call us for a diagnosis.",
      },
      {
        q: "Do you install new furnaces?",
        a: "Yes. When replacement makes more sense than repair, we size and install new high-efficiency furnaces for homes in Pingree Grove, Elgin, Huntley, Hampshire and nearby towns.",
      },
      {
        q: "Do you provide furnace repair in Pingree Grove, IL?",
        a: "Yes. Advance Thermo Care provides furnace repair and maintenance for homes in Pingree Grove and nearby communities.",
      },
      {
        q: "How often should a furnace be serviced?",
        a: "Once a year, ideally in early fall before the heating season starts.",
      },
      {
        q: "Should I repair or replace my furnace?",
        a: "If it's over 15 years old and the repair exceeds roughly a third of replacement cost, replacement usually wins. We give you both numbers.",
      },
      {
        q: "Do you offer emergency no-heat service?",
        a: "Please call during business hours to discuss urgent no-heat service.",
      },
    ],
  },
  {
    slug: "air-conditioners",
    category: "hvac",
    categoryTitle: "HVAC",
    title: "AC Repair in Pingree Grove, IL",
    h1: "AC Repair in Pingree Grove, IL",
    keyword: "AC repair",
    card: "Central air conditioning repair, tune-ups and replacement.",
    short:
      "Need AC repair in Pingree Grove, IL? Advance Thermo Care provides professional air conditioning repair, maintenance, and troubleshooting for homes in Pingree Grove and nearby areas.",
    description:
      "Looking for AC repair in Pingree Grove, IL? Advance Thermo Care diagnoses and repairs central air conditioning systems, including cooling problems, refrigerant issues, frozen coils, electrical faults and system breakdowns.",
    image: hvacImg,
    commonProblems: [
      "System runs but the house never cools",
      "Frozen evaporator coil or iced lines",
      "Refrigerant leaks and low charge",
      "Failed capacitor, contactor or compressor",
      "Water leaks from the condensate drain",
    ],
    solutions: [
      "Electronic leak detection and proper charge correction",
      "Coil cleaning and airflow restoration",
      "Electrical component replacement",
      "Condensate drain clearing and safety switch testing",
      "Right-sized system replacement with load calculation",
    ],
    benefits: [
      "Even, consistent cooling in every room",
      "Lower summer electricity bills",
      "Fewer breakdowns during heat waves",
      "Better humidity control",
    ],
    faqs: [
      {
        q: "Why is my AC running but not cooling?",
        a: "Usually a dirty filter or coil, a frozen evaporator, low refrigerant from a leak, or a failed capacitor on the outdoor unit. We test the system to find the cause instead of just adding refrigerant.",
      },
      {
        q: "Do you install new air conditioners?",
        a: "Yes. If your AC is old or needs a major repair such as a compressor, we size and install a new system for homes in Pingree Grove, Elgin, Huntley and nearby towns.",
      },
      {
        q: "Why does my AC freeze up?",
        a: "Almost always low airflow or low refrigerant. Both need diagnosis — adding refrigerant alone hides a leak.",
      },
      {
        q: "When should I schedule AC maintenance?",
        a: "Spring, before the first stretch of hot weather.",
      },
      {
        q: "Do you service ductless mini-splits?",
        a: "Yes, including multi-zone systems and inverter units.",
      },
      {
        q: "Do you provide AC repair in Pingree Grove, IL?",
        a: "Yes. Advance Thermo Care provides AC repair and maintenance for homes in Pingree Grove and nearby communities.",
      },
    ],
  },
  {
    slug: "heat-pumps-ductwork",
    category: "hvac",
    categoryTitle: "HVAC",
    title: "Heat Pump & Ductwork Repair",
    h1: "Heat Pump & Ductwork Repair in Pingree Grove, IL",
    keyword: "heat pump and ductwork repair",
    card: "Heat pump repair and service, plus ductwork and airflow fixes.",
    short:
      "Need heat pump repair in Pingree Grove or Hampshire, IL? Advance Thermo Care provides local heat pump repair and maintenance. Request service today.",
    description:
      "Advance Thermo Care provides professional heat pump repair and maintenance in Pingree Grove, Hampshire and nearby Illinois communities. If your heat pump is not heating or cooling properly, runs constantly, switches to auxiliary heat, builds ice on the outdoor unit, makes unusual noises or struggles to maintain a comfortable temperature, our technicians can inspect the system and identify the problem. We also check airflow, thermostat settings, electrical components and ductwork where needed. Contact Advance Thermo Care to discuss your heat pump problem and request a service appointment.",
    image: processImg,
    commonProblems: [
      "Heat pump not switching between heating and cooling",
      "Constant auxiliary/emergency heat operation",
      "Ice build-up on the outdoor unit",
      "Rooms that never reach temperature",
      "Leaky, undersized or crushed ducts",
    ],
    solutions: [
      "Heat pump heating and cooling diagnostics",
      "Reversing valve and defrost system diagnostics",
      "Auxiliary and emergency heat troubleshooting",
      "Static pressure and airflow testing",
      "Duct sealing, insulation and repair",
      "Zoning and register balancing",
    ],
    benefits: [
      "Reliable heating and cooling performance",
      "Better comfort and balanced temperatures",
      "Improved airflow with less duct loss",
      "Efficient operation in cold weather",
      "Reduced strain from properly maintained equipment",
    ],
    faqs: [
      {
        q: "What are the signs that a heat pump needs repair?",
        a: "Common signs include poor heating or cooling, weak airflow, unusual noises, ice buildup, frequent cycling, or a heat pump that runs continuously. Professional diagnosis can identify the cause and determine the right repair.",
      },
      {
        q: "Why is my heat pump not heating or cooling properly?",
        a: "Several issues can cause poor heating or cooling, including airflow restrictions, refrigerant problems, reversing valve issues, defrost system problems, or incorrect controls. We inspect the system to identify the cause.",
      },
      {
        q: "Why is my heat pump covered in ice?",
        a: "Some frost can be normal during winter, but excessive ice can indicate airflow restrictions, defrost problems, refrigerant issues, or other equipment problems. A technician should inspect the system before the issue gets worse.",
      },
      {
        q: "How often should a heat pump be serviced?",
        a: "Regular professional maintenance helps keep a heat pump operating efficiently and can identify developing problems before they become major repairs. We recommend having the system inspected regularly based on its age and usage.",
      },
      {
        q: "Do you provide heat pump repair in Pingree Grove, IL?",
        a: "Yes. Advance Thermo Care provides heat pump repair, maintenance, and ductwork services in Pingree Grove, IL and surrounding areas.",
      },
    ],
  },
  {
    slug: "thermostats",
    category: "hvac",
    categoryTitle: "HVAC",
    title: "Thermostat Installation & Repair",
    h1: "Thermostat Installation & Repair in Elgin & Pingree Grove, IL",
    keyword: "thermostat installation and repair",
    card: "Smart and programmable thermostat installation and repair.",
    short:
      "Smart thermostat installation, repair and system integration in Pingree Grove, IL and surrounding areas.",
    description:
      "We provide thermostat installation, repair and control setup throughout Pingree Grove, IL and nearby communities. Our team works with smart thermostats, multi-stage systems, C-wire installation, sensors and zone controls to improve comfort, efficiency and reliable HVAC operation.",
    image: thermostatImg,
    commonProblems: [
      "Thermostat blank or losing power",
      "Temperature reading doesn't match the room",
      "Smart thermostat incompatible with multi-stage equipment",
      "Missing C-wire",
      "Short cycling caused by bad control settings",
    ],
    solutions: [
      "Control wiring repair and C-wire installation",
      "Smart and multi-stage thermostat setup",
      "Zone panel and sensor configuration",
      "Staging, swing and cycle-rate tuning",
      "Wi-Fi and app onboarding",
    ],
    benefits: [
      "Real energy savings from correct staging",
      "Remote control and scheduling",
      "Better comfort with fewer swings",
      "Equipment protection",
    ],
    faqs: [
      {
        q: "Why is my thermostat blank?",
        a: "A blank thermostat usually means dead batteries, a tripped breaker or furnace safety switch, a blown fuse on the furnace control board, or a missing C-wire on a smart thermostat. We test the wiring and the system to find which one it is.",
      },
      {
        q: "Why won't my thermostat turn on the heat or AC?",
        a: "Check that it is set to Heat or Cool and the temperature setting is past the room temperature. If it still won't start the system, the problem may be the wiring, the thermostat itself, or the furnace or AC, and we can test all three.",
      },
      {
        q: "Will a smart thermostat work with my system?",
        a: "Usually, but multi-stage and heat pump systems need correct configuration. We verify compatibility first.",
      },
      {
        q: "What is a C-wire?",
        a: "A common wire that provides continuous power. We can add one or install an adapter.",
      },
      {
        q: "How long does installation take?",
        a: "Typically under an hour, including setup and a walkthrough.",
      },
    ],
  },

  // ---------------- REFRIGERATION ----------------
  {
    slug: "condenser",
    category: "refrigeration",
    categoryTitle: "Refrigeration",
    title: "Condenser Repair",
    h1: "Refrigeration Condenser Repair in Pingree Grove, IL",
    keyword: "condenser repair",
    short: "Condensing unit repair, cleaning and replacement.",
    description:
      "The condenser rejects heat from the system — when it's dirty, undercharged or failing, everything downstream suffers. We service air-cooled and remote condensing units for residential and commercial refrigeration.",
    image: detailImg,
    commonProblems: [
      "High head pressure and compressor overheating",
      "Dirty or damaged condenser coil",
      "Failed condenser fan motor",
      "Refrigerant leaks at the unit",
      "Unit running constantly without pulling temperature",
    ],
    solutions: [
      "Deep coil cleaning and fin repair",
      "Fan motor, capacitor and contactor replacement",
      "Leak detection, repair and proper evacuation",
      "Charge verification by superheat/subcooling",
      "Condensing unit replacement and startup",
    ],
    benefits: [
      "Stable box temperatures",
      "Lower energy draw",
      "Reduced compressor failure risk",
      "Longer system life",
    ],
    faqs: [
      {
        q: "Why does my refrigeration compressor keep shutting off on high pressure?",
        a: "The most common cause is a dirty condenser coil or a failed condenser fan, which keeps the system from getting rid of heat. Cleaning the coil and repairing the fan usually fixes it before the compressor is damaged.",
      },
      {
        q: "How often should condenser coils be cleaned?",
        a: "Every 3–6 months in commercial settings, annually for lighter-duty systems.",
      },
      {
        q: "Can a dirty condenser cause product loss?",
        a: "Yes — it's one of the most common causes of gradual temperature rise.",
      },
      {
        q: "Do you handle remote condensing units?",
        a: "Yes, including rooftop and outdoor rack installations.",
      },
    ],
  },
  {
    slug: "evaporator",
    category: "refrigeration",
    categoryTitle: "Refrigeration",
    title: "Evaporator Coil Repair",
    h1: "Evaporator Coil & Defrost Repair in Pingree Grove, IL",
    keyword: "evaporator coil repair",
    short: "Evaporator coil, defrost and airflow diagnostics.",
    description:
      "Evaporator problems show up as ice, uneven temperatures and humidity issues. We diagnose defrost circuits, metering devices and airflow rather than simply adding refrigerant.",
    image: refrigerationImg,
    commonProblems: [
      "Iced-over evaporator coil",
      "Defrost cycle not initiating or terminating",
      "Failed evaporator fan motors",
      "Uneven cooling inside the box",
      "Excess humidity or condensation",
    ],
    solutions: [
      "Defrost timer, heater and termination testing",
      "Coil cleaning and ice remediation",
      "Fan motor and blade replacement",
      "TXV and metering device adjustment",
      "Drain line clearing and heat-trace repair",
    ],
    benefits: [
      "Consistent product temperatures",
      "No more repeated ice-ups",
      "Better humidity control",
      "Lower run time",
    ],
    faqs: [
      {
        q: "Why is my walk-in freezer not defrosting?",
        a: "A walk-in freezer that ices up usually has a failed defrost heater, defrost timer or controller, a bad termination sensor, or a door that isn't sealing. We test the defrost system and fix the part that failed.",
      },
      {
        q: "Why does my evaporator keep icing?",
        a: "Typically a defrost failure, restricted airflow, or a refrigerant charge problem.",
      },
      {
        q: "Do you service low-temp freezer evaporators?",
        a: "Yes, medium- and low-temperature systems both.",
      },
      {
        q: "How fast can you respond?",
        a: "Call during business hours so we can discuss the fastest available response.",
      },
    ],
  },
  {
    slug: "walk-in-coolers",
    category: "refrigeration",
    categoryTitle: "Refrigeration",
    title: "Walk-In Cooler & Freezer Repair",
    h1: "Walk-In Cooler & Freezer Repair in Pingree Grove & Elgin, IL",
    keyword: "walk-in cooler and freezer repair",
    short: "Walk-in cooler and freezer repair, maintenance and installation.",
    description:
      "Walk-ins are business-critical. We handle sealed systems, controls, doors, panels and gaskets, plus preventive maintenance programs that keep temperatures logged and stable.",
    image: refrigerationImg,
    commonProblems: [
      "Box temperature drifting above setpoint",
      "Compressor short cycling",
      "Door gasket, hinge and closer failures",
      "Frost build-up on panels and floor",
      "Controller and alarm faults",
    ],
    solutions: [
      "Full sealed-system diagnostics and repair",
      "Controller programming and alarm setup",
      "Door, gasket, sweep and closer replacement",
      "Preventive maintenance agreements",
      "New walk-in installation and startup",
    ],
    benefits: [
      "Protected inventory and reduced spoilage",
      "Health-inspection-ready temperature control",
      "Fewer emergency shutdowns",
      "Predictable maintenance costs",
    ],
    faqs: [
      {
        q: "Do you repair walk-in coolers in Elgin and Huntley?",
        a: "Yes. We repair walk-in coolers and freezers for restaurants and food businesses in Elgin, Huntley, Pingree Grove, Hampshire, St. Charles and nearby towns.",
      },
      {
        q: "Do you offer maintenance contracts?",
        a: "Yes — scheduled maintenance visits with documented temperature readings.",
      },
      {
        q: "When do you schedule walk-in cooler service?",
        a: "We work by appointment during business hours, Monday to Friday 8 AM to 5 PM and Saturday 9 AM to 5 PM, and we try to schedule visits around your busiest times.",
      },
      {
        q: "Do you install new walk-ins?",
        a: "We install, relocate and commission walk-in coolers and freezers.",
      },
    ],
  },
  {
    slug: "free-standing-refrigerators",
    category: "refrigeration",
    categoryTitle: "Refrigeration",
    title: "Refrigerator Repair",
    h1: "Refrigerator Repair in Pingree Grove, IL",
    keyword: "refrigerator repair",
    short: "Residential and commercial reach-in refrigerator repair.",
    description:
      "Reach-ins, prep tables and residential refrigerators — cooling, ice, water and control repairs handled with correct parts and clean workmanship.",
    image: appliancesImg,
    commonProblems: [
      "Not cooling or cooling intermittently",
      "Freezer works but fridge section doesn't",
      "Ice maker and water dispenser failures",
      "Loud compressor or fan noise",
      "Water pooling inside the cabinet",
    ],
    solutions: [
      "Sealed-system and compressor diagnostics",
      "Damper, thermistor and control board repair",
      "Ice maker and water line service",
      "Defrost system repair",
      "Gasket and door alignment",
    ],
    benefits: [
      "Food kept safely in range",
      "Quieter, more efficient operation",
      "Repairs that avoid full replacement",
      "Fast turnaround on common parts",
    ],
    faqs: [
      {
        q: "Why is my refrigerator not cooling but the freezer works?",
        a: "This usually points to a blocked or frosted vent between the sections, a failed evaporator fan, a defrost problem or a stuck damper. These are common, repairable problems.",
      },
      {
        q: "Do you repair ice makers and water dispensers?",
        a: "Yes. We repair ice makers that stop making ice, leak or jam, and water dispensers that don't flow.",
      },
      {
        q: "Is it worth repairing a refrigerator?",
        a: "Often yes, especially for units under 10 years old or premium models.",
      },
      {
        q: "Do you carry common parts on the truck?",
        a: "We stock high-failure-rate parts to finish most jobs in one visit.",
      },
      {
        q: "Do you service commercial reach-ins?",
        a: "Yes, including prep tables and merchandisers.",
      },
    ],
  },
  {
    slug: "wine-coolers",
    category: "refrigeration",
    categoryTitle: "Refrigeration",
    title: "Wine Cooler Repair",
    h1: "Wine Cooler Repair in Pingree Grove, IL",
    keyword: "wine cooler repair",
    short: "Wine cellar and wine refrigeration repair and calibration.",
    description:
      "Wine storage demands tight temperature and humidity control. We service built-in and free-standing wine coolers, dual-zone units and small cellar systems.",
    image: wineImg,
    commonProblems: [
      "Temperature drifting out of the correct range",
      "Dual zones not holding separate setpoints",
      "Condensation or humidity problems",
      "Compressor or thermoelectric module failure",
      "Door seal and UV glass issues",
    ],
    solutions: [
      "Zone calibration and control diagnostics",
      "Thermoelectric and compressor system repair",
      "Humidity and airflow correction",
      "Seal, hinge and rack replacement",
      "Preventive maintenance for cellar systems",
    ],
    benefits: [
      "Collection protected at proper temperature",
      "Stable humidity that preserves corks",
      "Quiet, vibration-controlled operation",
      "Extended unit lifespan",
    ],
    faqs: [
      {
        q: "Why is my wine cooler not cooling?",
        a: "Common causes are a dirty condenser, a failed fan, a bad thermostat or sensor, or a door seal that doesn't close properly. On built-in units, blocked ventilation in the cabinet is also a frequent cause.",
      },
      {
        q: "What temperature should a wine cooler hold?",
        a: "Generally 45–55°F for whites and 55–65°F for reds, with minimal fluctuation.",
      },
      {
        q: "Do you service built-in units?",
        a: "Yes, including cabinetry-integrated and dual-zone models.",
      },
      {
        q: "Can vibration damage wine?",
        a: "Over time, yes. We check compressor mounts and isolation during service.",
      },
    ],
  },

  // ---------------- HIGH-END APPLIANCES ----------------
  {
    slug: "sub-zero",
    category: "high-end-appliances",
    categoryTitle: "High-End Appliances",
    title: "Sub-Zero Repair",
    h1: "Sub-Zero Refrigerator Repair in Pingree Grove & St. Charles, IL",
    keyword: "Sub-Zero refrigerator repair",
    short: "Built-in Sub-Zero refrigeration repair and maintenance.",
    description:
      "Sub-Zero built-ins use dual refrigeration systems and platform-specific controls. We diagnose sealed systems, condenser assemblies and electronic controls without damaging your cabinetry.",
    image: appliancesImg,
    commonProblems: [
      "One compartment cold, the other warm",
      "Vacuum condenser fouling and overheating",
      "Ice maker not producing",
      "Control panel errors and alarms",
      "Door seals and hinge alignment",
    ],
    solutions: [
      "Dual sealed-system diagnostics",
      "Condenser cleaning and fan service",
      "Control board and sensor replacement",
      "Ice maker rebuild and water line repair",
      "Gasket, hinge and panel alignment",
    ],
    benefits: [
      "Preserved value of a premium appliance",
      "OEM-grade parts and correct procedures",
      "Careful, cabinetry-safe service",
      "Long-term maintenance guidance",
    ],
    faqs: [
      {
        q: "Why is my Sub-Zero refrigerator not cooling?",
        a: "On Sub-Zero units the most common cause is a dirty condenser, followed by a failed fan, a sensor or a control problem. Because Sub-Zero uses two cooling systems, one section can warm up while the other stays cold.",
      },
      {
        q: "Why is the service light on my Sub-Zero?",
        a: "On many Sub-Zero models the service light is a reminder to clean the condenser. If it stays on after cleaning, or the unit isn't cooling, it should be checked.",
      },
      {
        q: "Do you work on older Sub-Zero units?",
        a: "Yes, including legacy 500 and 600 series built-ins.",
      },
      {
        q: "How often should the condenser be cleaned?",
        a: "Every 6–12 months — it's the single biggest cause of premature failure.",
      },
      {
        q: "Can you service integrated column units?",
        a: "Yes, refrigerator, freezer and wine columns.",
      },
    ],
  },
  {
    slug: "viking",
    category: "high-end-appliances",
    categoryTitle: "High-End Appliances",
    title: "Viking Repair",
    h1: "Viking Range & Oven Repair in Pingree Grove, IL",
    keyword: "Viking range and oven repair",
    short: "Viking range, oven and refrigeration repair.",
    description:
      "Professional-grade Viking ranges, ovens and refrigeration serviced by technicians familiar with their burner assemblies, ignition systems and control platforms.",
    image: appliancesImg,
    commonProblems: [
      "Burners not igniting or clicking continuously",
      "Oven not holding calibrated temperature",
      "Convection fan and element failures",
      "Refrigerator not cooling properly",
      "Door hinge and seal wear",
    ],
    solutions: [
      "Ignition system and burner rebuild",
      "Oven calibration and element replacement",
      "Control board diagnostics",
      "Sealed-system refrigeration repair",
      "Hinge, spring and gasket service",
    ],
    benefits: [
      "Restored professional cooking performance",
      "Accurate, repeatable oven temperatures",
      "Safe gas and electrical operation",
      "Extended appliance life",
    ],
    faqs: [
      {
        q: "Why won't my Viking oven heat up?",
        a: "On gas Viking ovens the most common cause is a weak oven igniter; on electric models it is usually a failed bake or broil element, a sensor or the control. We test each part before replacing anything.",
      },
      {
        q: "Why do my burners keep clicking?",
        a: "Usually a wet or cracked igniter, or a misaligned burner cap. Both are quick fixes.",
      },
      {
        q: "Can you calibrate my oven?",
        a: "Yes, we verify with independent instrumentation and adjust the offset.",
      },
      { q: "Do you service Viking refrigeration?", a: "Yes, built-in and free-standing models." },
    ],
  },
  {
    slug: "thermador",
    category: "high-end-appliances",
    categoryTitle: "High-End Appliances",
    title: "Thermador Repair",
    h1: "Thermador Appliance Repair in Pingree Grove, IL",
    keyword: "Thermador appliance repair",
    short: "Thermador cooktop, oven and refrigeration specialists.",
    description:
      "Star burner cooktops, steam and speed ovens, and built-in refrigeration — we service the full Thermador lineup with proper diagnostics and OEM-grade parts.",
    image: appliancesImg,
    commonProblems: [
      "Induction cooktop error codes",
      "Star burner uneven flame",
      "Steam oven water system faults",
      "Refrigerator temperature drift",
      "Touch control unresponsiveness",
    ],
    solutions: [
      "Induction module and sensor replacement",
      "Burner and orifice service",
      "Steam generator and water valve repair",
      "Sealed-system and control diagnostics",
      "User interface board replacement",
    ],
    benefits: [
      "Precise cooking control restored",
      "Fewer repeat service calls",
      "Correct parts, correct procedures",
      "Protected warranty compliance",
    ],
    faqs: [
      {
        q: "Why won't my Thermador gas burner light?",
        a: "Usually the burner cap is out of place, the igniter is dirty or wet, or the spark module has failed. If cleaning and reseating the cap doesn't help, we can test the igniter and spark module.",
      },
      {
        q: "What do induction error codes mean?",
        a: "They usually point to a specific power module or sensor — we read them at the board.",
      },
      { q: "Do you service steam ovens?", a: "Yes, including descaling and water system repairs." },
      {
        q: "Do you handle built-in column refrigeration?",
        a: "Yes, including Freedom column installations.",
      },
    ],
  },
  {
    slug: "wolf",
    category: "high-end-appliances",
    categoryTitle: "High-End Appliances",
    title: "Wolf Repair",
    h1: "Wolf Range & Oven Repair in Pingree Grove, IL",
    keyword: "Wolf range and oven repair",
    short: "Wolf range, cooktop and oven repair.",
    description:
      "Dual-fuel and gas Wolf ranges, rangetops, wall ovens and modules. We restore ignition, calibration and convection performance to factory specification.",
    image: appliancesImg,
    commonProblems: [
      "Oven overheating or under-heating",
      "Spark module clicking after ignition",
      "Broil element or convection fan failure",
      "Griddle and charbroiler temperature issues",
      "Control display faults",
    ],
    solutions: [
      "Thermostat and probe calibration",
      "Spark module and igniter replacement",
      "Element, fan and relay repair",
      "Gas pressure verification and adjustment",
      "Control board diagnostics and replacement",
    ],
    benefits: [
      "Consistent, professional cooking results",
      "Safe gas operation verified on every visit",
      "Restored convection performance",
      "Longer appliance service life",
    ],
    faqs: [
      {
        q: "Why won't my Wolf range burner light?",
        a: "A Wolf burner that clicks but won't light usually has a misaligned burner cap, a clogged port or a worn igniter. If the burner doesn't click at all, the spark module or switch may need to be replaced.",
      },
      {
        q: "Why is my Wolf oven off by 25 degrees?",
        a: "Typically a calibration offset or an aging temperature probe — both correctable.",
      },
      {
        q: "Do you service Wolf modules and griddles?",
        a: "Yes, including integrated cooktop modules.",
      },
      {
        q: "Are parts readily available?",
        a: "We source OEM-grade parts; most repairs finish within a few days.",
      },
    ],
  },
  {
    slug: "kitchenaid",
    category: "high-end-appliances",
    categoryTitle: "High-End Appliances",
    title: "KitchenAid Repair",
    h1: "KitchenAid Appliance Repair in Pingree Grove, IL",
    keyword: "KitchenAid appliance repair",
    short: "KitchenAid refrigerator, oven and dishwasher repair.",
    description:
      "Full-line KitchenAid service — refrigeration, cooking and dishwashers — with the same diagnostic care we bring to every premium appliance.",
    image: appliancesImg,
    commonProblems: [
      "Refrigerator not cooling or ice maker failure",
      "Dishwasher not draining or cleaning poorly",
      "Oven temperature and self-clean faults",
      "Noisy fans and pumps",
      "Water leaks and valve failures",
    ],
    solutions: [
      "Sealed-system and defrost repair",
      "Drain pump, valve and spray arm service",
      "Oven sensor and element replacement",
      "Control board and wiring diagnostics",
      "Leak tracing and seal replacement",
    ],
    benefits: [
      "Appliances back to full performance",
      "Cost-effective repairs over replacement",
      "One provider for the whole kitchen",
      "Clean, respectful in-home service",
    ],
    faqs: [
      {
        q: "Why is my KitchenAid refrigerator not cooling?",
        a: "Frequent causes are a dirty condenser coil, a failed evaporator or condenser fan, a defrost problem or a faulty control board. We diagnose the cause and give you a repair price before any work starts.",
      },
      {
        q: "Why won't my KitchenAid dishwasher drain?",
        a: "Most often the filter or drain hose is clogged, the garbage disposal connection is blocked, or the drain pump has failed. We clear blockages and replace the pump if needed.",
      },
      {
        q: "Is a dishwasher repair worth it?",
        a: "For most premium units, yes — drain and spray issues are inexpensive to correct.",
      },
      {
        q: "Do you repair French-door refrigerators?",
        a: "Yes, including ice and water dispenser systems.",
      },
      { q: "How soon can you come out?", a: "Often same or next day within our service area." },
    ],
  },
];

export const getCategory = (slug) => categories.find((c) => c.slug === slug);
export const getServicesByCategory = (slug) => services.filter((s) => s.category === slug);
export const getService = (category, slug) =>
  services.find((s) => s.category === category && s.slug === slug);

export default services;
