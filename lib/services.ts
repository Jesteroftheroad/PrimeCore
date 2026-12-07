import type { PlanKey } from "@/components/visuals/plans";

export type Service = {
  slug: string;
  title: string;
  short: string;
  summary: string;
  intro: string;
  plan: PlanKey;
  scope: { area: string; tasks: string[] }[];
  considerations: string[];
  suited: string[];
};

export const services: Service[] = [
  {
    slug: "commercial-office-cleaning",
    title: "Commercial Office Cleaning",
    short: "Office Cleaning",
    summary:
      "Scheduled cleaning for workplaces of every size, from reception to boardroom.",
    intro:
      "An office is judged in the first ten seconds and worked in for eight hours. We build cleaning programs that hold up to both, scheduled around how your team actually uses the space.",
    plan: "office",
    scope: [
      { area: "Reception & entry", tasks: ["Glass and entry doors", "Front desk and seating", "Entry mats and floor care"] },
      { area: "Workstations", tasks: ["Desk surfaces (cleared areas)", "High-touch points: handles, switches, phones", "Waste and recycling collection"] },
      { area: "Meeting rooms", tasks: ["Tables and chairs", "Whiteboards on request", "Reset to standard layout"] },
      { area: "Kitchens & break rooms", tasks: ["Counters, sinks and appliances exteriors", "Tables and seating", "Floors and waste"] },
      { area: "Washrooms", tasks: ["Fixtures cleaned and disinfected", "Consumables restocked", "Floors mopped"] },
    ],
    considerations: [
      "After-hours or early-morning service windows",
      "Secure access, key and alarm procedures",
      "Separate scopes for daily, weekly and periodic tasks",
    ],
    suited: ["Corporate offices", "Professional services firms", "Shared and multi-tenant floors"],
  },
  {
    slug: "medical-dental-clinic-cleaning",
    title: "Medical & Dental Clinic Cleaning",
    short: "Medical & Dental",
    summary:
      "Detail-oriented cleaning for clinical environments where cleanliness is visible to every patient.",
    intro:
      "Patients read cleanliness as a proxy for care. We plan clinic cleaning around your operatories, waiting areas and washrooms, and coordinate with your team on what is ours to clean and what remains clinical staff responsibility.",
    plan: "clinic",
    scope: [
      { area: "Waiting & reception", tasks: ["Seating and counters", "High-touch surfaces", "Glass and entry"] },
      { area: "Treatment rooms (non-clinical surfaces)", tasks: ["Floors", "Counters as agreed with staff", "Waste collection (non-biomedical)"] },
      { area: "Washrooms", tasks: ["Fixtures disinfected", "Consumables restocked", "Floors"] },
      { area: "Staff areas", tasks: ["Kitchens and break rooms", "Offices and charting areas"] },
    ],
    considerations: [
      "Clearly divided responsibilities between our team and clinical staff",
      "Product selection agreed with the clinic",
      "Service windows outside patient hours",
    ],
    suited: ["Dental offices", "Medical and specialist clinics", "Physiotherapy and allied health"],
  },
  {
    slug: "retail-commercial-cleaning",
    title: "Retail & Commercial Cleaning",
    short: "Retail & Commercial",
    summary:
      "Presentation-focused cleaning that keeps storefronts and sales floors ready to open.",
    intro:
      "In retail, the floor is part of the product. We schedule around trading hours so your space is reset, bright and ready before the first customer walks in.",
    plan: "retail",
    scope: [
      { area: "Storefront", tasks: ["Entry glass and doors", "Entry mats", "Window ledges"] },
      { area: "Sales floor", tasks: ["Floor care", "Fixture and display dusting", "Fitting rooms"] },
      { area: "Back of house", tasks: ["Stockroom floors", "Staff room and kitchen", "Waste and cardboard staging"] },
      { area: "Washrooms", tasks: ["Fixtures disinfected", "Consumables restocked"] },
    ],
    considerations: [
      "Pre-opening or post-closing service windows",
      "Seasonal and promotional-period adjustments",
      "Multi-location consistency",
    ],
    suited: ["Boutiques and showrooms", "Commercial units", "Service counters and studios"],
  },
  {
    slug: "janitorial-services",
    title: "Janitorial Services",
    short: "Janitorial",
    summary:
      "Recurring janitorial programs with a defined scope, schedule and point of contact.",
    intro:
      "Janitorial work is the routine that keeps a building functioning. We formalize it: a written scope, a predictable schedule, and someone accountable when something needs attention.",
    plan: "janitorial",
    scope: [
      { area: "Daily routines", tasks: ["Waste and recycling", "Washroom servicing", "Spot cleaning"] },
      { area: "Weekly routines", tasks: ["Detailed dusting", "Floor care", "Kitchen detailing"] },
      { area: "Periodic tasks", tasks: ["High dusting", "Baseboards and vents", "Scheduled as agreed"] },
      { area: "Consumables", tasks: ["Restocking from client supply", "Low-stock reporting"] },
    ],
    considerations: [
      "Daily, weekly and monthly task frequencies documented",
      "Single point of contact for requests",
      "Scope reviewed as your occupancy changes",
    ],
    suited: ["Commercial buildings", "Offices", "Mixed-use facilities"],
  },
  {
    slug: "warehouse-industrial-office-cleaning",
    title: "Warehouse & Industrial Office Cleaning",
    short: "Warehouse & Industrial",
    summary:
      "Practical cleaning for the office, staff and amenity spaces inside industrial facilities.",
    intro:
      "Industrial sites run on shifts, safety and throughput. We focus on the spaces your people use every day: offices, lunchrooms, washrooms and locker areas, scheduled around operations.",
    plan: "warehouse",
    scope: [
      { area: "Site offices", tasks: ["Desks and surfaces", "Floors", "Waste"] },
      { area: "Lunchrooms", tasks: ["Tables, counters and sinks", "Appliance exteriors", "Floors"] },
      { area: "Washrooms & lockers", tasks: ["Fixtures disinfected", "Consumables restocked", "Floors"] },
      { area: "Entries & corridors", tasks: ["Entry mats", "Floor care", "Glass"] },
    ],
    considerations: [
      "Site safety orientation and PPE requirements",
      "Shift-aware scheduling",
      "Clear boundaries between office areas and operational floor",
    ],
    suited: ["Distribution centres", "Light industrial units", "Trade and logistics facilities"],
  },
  {
    slug: "common-area-maintenance",
    title: "Common Area Maintenance",
    short: "Common Areas",
    summary:
      "Consistent care for the lobbies, corridors and shared spaces that define a property.",
    intro:
      "Shared spaces belong to everyone, which often means they are maintained by no one in particular. We give property managers a defined program for the lobbies, corridors, elevators and amenity spaces tenants see every day.",
    plan: "common",
    scope: [
      { area: "Lobbies & entrances", tasks: ["Glass and doors", "Floors and mats", "Mailroom areas"] },
      { area: "Corridors & stairwells", tasks: ["Floor care", "Handrails", "Spot cleaning walls"] },
      { area: "Elevators", tasks: ["Interior panels and buttons", "Door tracks", "Floors"] },
      { area: "Shared amenities", tasks: ["Washrooms", "Amenity rooms", "Waste rooms (as scoped)"] },
    ],
    considerations: [
      "Visit frequency matched to building traffic",
      "Reporting suited to property management",
      "Coordination with building staff and tenants",
    ],
    suited: ["Commercial properties", "Multi-tenant buildings", "Strata and mixed-use common areas"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
