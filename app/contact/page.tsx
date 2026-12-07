import type { Metadata } from "next";
import { Phone, MapPin, Clock } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { QuoteForm } from "@/components/quote/quote-form";
import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { serviceOptions } from "@/lib/quote";

export const metadata: Metadata = {
  title: "Request a Quote",
  description: "Request a facility assessment and commercial cleaning quote from PrimeCore Facility Services in Metro Vancouver. Call 250-608-7356.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams;
  const idx = services.findIndex((s) => s.slug === service);
  const initialService = idx >= 0 ? serviceOptions[idx] : undefined;
  return (
    <>
      <PageHero
        eyebrow="Contact / Request a Quote"
        title="Tell us about your facility."
        lead="Three short steps. We'll use your answers to prepare for a facility assessment and a cleaning plan built around your space."
        aside={
          <div className="grid gap-px overflow-hidden rounded-[10px] bg-white/[0.08] ring-1 ring-white/[0.08]">
            <a href={site.phone.href} className="group flex items-center justify-between bg-ink p-6 transition-colors hover:bg-slate">
              <span>
                <span className="eyebrow block text-steel">Call us</span>
                <span className="mt-2 block text-2xl font-medium tracking-[-0.02em] tabular-nums">{site.phone.display}</span>
              </span>
              <span className="flex size-11 items-center justify-center rounded-full bg-mint text-ink"><Phone className="size-4" strokeWidth={2} /></span>
            </a>
            <div className="flex items-start gap-4 bg-ink p-6">
              <MapPin className="mt-0.5 size-4 text-mint" strokeWidth={1.75} />
              <span>
                <span className="eyebrow block text-steel">Service area</span>
                <span className="mt-2 block text-[15px] text-paper/80">Metro Vancouver, British Columbia</span>
              </span>
            </div>
            <div className="flex items-start gap-4 bg-ink p-6">
              <Clock className="mt-0.5 size-4 text-mint" strokeWidth={1.75} />
              <span>
                <span className="eyebrow block text-steel">Typical response</span>
                <span className="mt-2 block text-[15px] text-paper/80">We follow up on every enquiry to arrange next steps.</span>
              </span>
            </div>
          </div>
        }
      />
      <section className="bg-paper py-16 md:py-24">
        <div className="container-x">
          <QuoteForm initialService={initialService} />
        </div>
      </section>
    </>
  );
}
