import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { CtaBand } from "@/components/ui/cta-band";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ServiceArea } from "@/components/home/service-area";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "PrimeCore Facility Services is a Metro Vancouver commercial cleaning company built around consistency, accountability and precision.",
  alternates: { canonical: "/about" },
};

const traits = [
  ["Precise", "We define the work before we do it, and we do what we defined."],
  ["Dependable", "Schedules are kept. When something changes, you hear it from us first."],
  ["Accountable", "Work is checked, issues are owned, and fixes are confirmed."],
  ["Discreet", "Our teams work around your people, your clients and your security procedures."],
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About PrimeCore"
        title="Modern facility care, built around consistency, accountability and precision."
      />
      <section className="bg-paper py-20 md:py-32">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="md:col-span-3"><Reveal><Eyebrow index="01">Why we exist</Eyebrow></Reveal></div>
          <div className="space-y-6 md:col-span-8">
            <Reveal>
              <p className="text-[clamp(1.5rem,2.6vw,2.25rem)] font-medium leading-[1.2] tracking-[-0.025em] text-balance">
                Commercial cleaning is often treated as a commodity — until a missed visit, an unclear scope or an unanswered call makes it a problem.
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="max-w-2xl text-lead text-steel-dark">
                PrimeCore was built to run facility care the way well-managed operations run everything else: with defined scopes, structured schedules, documented tasks and regular review. Our clients are the property managers, office managers and business owners who need their facilities handled — and don&apos;t have time to manage their cleaners.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="max-w-2xl text-lead text-steel-dark">
                We work on recurring commercial contracts across {site.region.replace(", Canada", "")}, serving offices, clinics, retail spaces, industrial facilities and commercial properties.
              </p>
            </Reveal>
          </div>
        </div>
      </section>
      <section className="bg-paper pb-20 md:pb-32">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="md:col-span-3"><Reveal><Eyebrow index="02">How we behave</Eyebrow></Reveal></div>
          <div className="grid border-t border-ink/10 sm:grid-cols-2 md:col-span-9">
            {traits.map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.05} className={`border-b border-ink/10 py-8 ${i % 2 ? "sm:border-l sm:pl-8" : "sm:pr-8"}`}>
                <h2 className="text-h3 font-medium">{t}</h2>
                <p className="mt-3 text-[15.5px] leading-relaxed text-steel-dark">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <ServiceArea />
      <CtaBand />
    </>
  );
}
