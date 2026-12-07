import type { PlanKey } from "@/components/visuals/plans";

export type Industry = {
  slug: string;
  title: string;
  label: string;
  description: string;
  priorities: string[];
  services: string[];
  plan: PlanKey;
};

export const industries: Industry[] = [
  {
    slug: "offices",
    title: "Offices",
    label: "Corporate & professional",
    description:
      "Workplaces where first impressions, shared kitchens and meeting rooms all need to be right every morning.",
    priorities: ["Reliable after-hours schedules", "High-touch point attention", "Presentation of client-facing areas"],
    services: ["commercial-office-cleaning", "janitorial-services"],
    plan: "office",
  },
  {
    slug: "healthcare-dental",
    title: "Healthcare & Dental",
    label: "Clinics & practices",
    description:
      "Patient-facing environments where cleanliness is read as a signal of care and professionalism.",
    priorities: ["Defined split of clinical vs. cleaning duties", "Waiting room and washroom standards", "Service outside patient hours"],
    services: ["medical-dental-clinic-cleaning"],
    plan: "clinic",
  },
  {
    slug: "retail",
    title: "Retail",
    label: "Storefronts & showrooms",
    description:
      "Customer-facing spaces where the floor, glass and fitting rooms are part of the brand experience.",
    priorities: ["Ready before opening", "Entry and glass presentation", "Consistency across locations"],
    services: ["retail-commercial-cleaning"],
    plan: "retail",
  },
  {
    slug: "commercial-properties",
    title: "Commercial Properties",
    label: "Property management",
    description:
      "Multi-tenant buildings where lobbies, corridors and shared amenities shape how tenants feel about the property.",
    priorities: ["Defined common-area scope", "Responsive issue handling", "Communication suited to property managers"],
    services: ["common-area-maintenance", "janitorial-services"],
    plan: "common",
  },
  {
    slug: "warehousing-industrial",
    title: "Warehousing & Industrial",
    label: "Logistics & light industrial",
    description:
      "Operational facilities where offices, lunchrooms and washrooms support shift teams around the clock.",
    priorities: ["Shift-aware scheduling", "Site safety compliance", "Durable, practical routines"],
    services: ["warehouse-industrial-office-cleaning"],
    plan: "warehouse",
  },
];
