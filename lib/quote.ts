/** Shared quote-enquiry schema: used by the client form and the API route. */
export const industryOptions = ["Office", "Healthcare / dental", "Retail", "Commercial property", "Warehouse / industrial", "Other"] as const;
export const sizeOptions = ["Under 2,500 sq ft", "2,500 – 5,000 sq ft", "5,000 – 10,000 sq ft", "10,000 – 25,000 sq ft", "25,000 – 50,000 sq ft", "50,000+ sq ft", "Not sure"] as const;
export const serviceOptions = ["Commercial office cleaning", "Medical & dental clinic cleaning", "Retail & commercial cleaning", "Janitorial services", "Warehouse & industrial office cleaning", "Common area maintenance"] as const;
export const frequencyOptions = ["Daily (5+ / week)", "2–4 times / week", "Weekly", "Bi-weekly", "Monthly", "One-time / initial clean"] as const;
export const hoursOptions = ["Early morning", "Daytime", "Evening", "Overnight", "Flexible"] as const;
export const startOptions = ["As soon as possible", "Within 30 days", "1–3 months", "Just exploring"] as const;

export type QuoteData = {
  businessName: string;
  address: string;
  industry: string;
  squareFootage: string;
  services: string[];
  frequency: string;
  hours: string;
  startDate: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
  company_website?: string; // honeypot
};

export const emptyQuote: QuoteData = {
  businessName: "", address: "", industry: "", squareFootage: "",
  services: [], frequency: "", hours: "", startDate: "",
  name: "", email: "", phone: "", notes: "", company_website: "",
};

export type Errors = Partial<Record<keyof QuoteData, string>>;

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const digits = (s: string) => s.replace(/\D/g, "");
const oneOf = (v: string, list: readonly string[]) => list.includes(v);

export const stepFields: (keyof QuoteData)[][] = [
  ["businessName", "address", "industry", "squareFootage"],
  ["services", "frequency", "hours", "startDate"],
  ["name", "email", "phone", "notes"],
];

export function validate(d: QuoteData, fields: (keyof QuoteData)[] = stepFields.flat()): Errors {
  const e: Errors = {};
  const has = (k: keyof QuoteData) => fields.includes(k);
  if (has("businessName") && d.businessName.trim().length < 2) e.businessName = "Enter your business name.";
  if (has("address") && d.address.trim().length < 5) e.address = "Enter the facility address or area.";
  if (has("industry") && !oneOf(d.industry, industryOptions)) e.industry = "Select an industry.";
  if (has("squareFootage") && !oneOf(d.squareFootage, sizeOptions)) e.squareFootage = "Select an approximate size.";
  if (has("services") && (d.services.length === 0 || !d.services.every((s) => oneOf(s, serviceOptions)))) e.services = "Select at least one service.";
  if (has("frequency") && !oneOf(d.frequency, frequencyOptions)) e.frequency = "Select a cleaning frequency.";
  if (has("hours") && !oneOf(d.hours, hoursOptions)) e.hours = "Select preferred cleaning hours.";
  if (has("startDate") && !oneOf(d.startDate, startOptions)) e.startDate = "Select an approximate start.";
  if (has("name") && d.name.trim().length < 2) e.name = "Enter your name.";
  if (has("email") && !emailRe.test(d.email.trim())) e.email = "Enter a valid email address.";
  if (has("phone") && (digits(d.phone).length < 10 || digits(d.phone).length > 11)) e.phone = "Enter a valid phone number.";
  if (has("notes") && d.notes.length > 2000) e.notes = "Please keep this under 2,000 characters.";
  for (const k of ["businessName", "address", "name", "email", "phone"] as const) {
    if (has(k) && d[k].length > 200) e[k] = "This entry is too long.";
  }
  return e;
}
