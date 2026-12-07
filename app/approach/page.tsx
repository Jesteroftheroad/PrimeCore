import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Standard } from "@/components/home/standard";
import { Method } from "@/components/home/method";
import { Quality } from "@/components/home/quality";
import { CtaBand } from "@/components/ui/cta-band";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";

export const metadata: Metadata = {
  title: "Our Approach",
  description: "How PrimeCore plans, delivers and inspects commercial cleaning: the PrimeCore Standard, the five-stage PrimeCore Method and our approach to quality.",
  alternates: { canonical: "/approach" },
};

const commitments = [
  ["A written scope", "You see exactly what will be cleaned, where and how often — before service starts."],
  ["A defined schedule", "Service windows are set around your operating hours and access requirements."],
  ["A point of contact", "Questions, requests and issues go to one accountable person."],
  ["A review rhythm", "Work is inspected against the scope, and the scope is revisited as your needs change."],
];

export default function ApproachPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Approach"
        title="Facility care is an operating system."
        lead="Reliable cleaning doesn’t come from good intentions. It comes from clear scopes, structured routines and a habit of checking the work."
      />
      <section className="bg-paper pt-20 md:pt-28">
        <div className="container-x grid gap-10 md:grid-cols-12">
          <div className="md:col-span-3"><Eyebrow>What you can expect</Eyebrow></div>
          <div className="grid gap-px overflow-hidden rounded-[10px] bg-ink/[0.08] ring-1 ring-ink/[0.08] sm:grid-cols-2 md:col-span-9">
            {commitments.map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.05} className="bg-paper p-8">
                <span className="font-mono text-[12px] text-mint-deep">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="mt-8 text-[20px] font-medium tracking-[-0.02em]">{t}</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-steel-dark">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <Standard />
      <Method />
      <Quality />
      <CtaBand />
    </>
  );
}
