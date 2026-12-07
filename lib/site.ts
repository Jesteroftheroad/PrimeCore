export const site = {
  name: "PrimeCore",
  legalName: "PRIMECORE Facility Services",
  descriptor: "Facility Services",
  tagline: "Facility care. Under control.",
  secondary: "Commercial cleaning, managed with precision.",
  positioning:
    "Modern facility care, built around consistency, accountability and precision.",
  description:
    "PrimeCore Facility Services provides commercial cleaning and janitorial services for offices, clinics, retail, warehouses and commercial properties across Metro Vancouver, British Columbia.",
  region: "Metro Vancouver, British Columbia, Canada",
  phone: {
    display: "250-608-7356",
    href: "tel:+12506087356",
    e164: "+12506087356",
  },
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;

export const nav = [
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Our Approach", href: "/approach" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const serviceAreas = [
  "Vancouver",
  "Burnaby",
  "Richmond",
  "Surrey",
  "Coquitlam",
  "North Vancouver",
  "West Vancouver",
] as const;
