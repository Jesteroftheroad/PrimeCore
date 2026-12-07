import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/services";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { Media } from "@/components/ui/media";
import { FloorPlan } from "@/components/visuals/plans";
import { CtaBand } from "@/components/ui/cta-band";

export const metadata: Metadata = {
  title: "Commercial Cleaning Services",
  description: "Office, medical and dental, retail, janitorial, warehouse and common area cleaning services across Metro Vancouver.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Commercial cleaning, managed with precision."
        lead="Six service disciplines, each delivered with a written scope of work, a defined schedule and regular quality inspections."
      />
      <section className="bg-paper py-20 md:py-28">
        <div className="container-x space-y-4">
          {services.map((s, i) => (
            <Reveal key={s.slug}>
              <Link href={`/services/${s.slug}`} className="group grid overflow-hidden rounded-[10px] bg-white ring-1 ring-ink/[0.07] transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(16,25,35,0.3)] md:grid-cols-12">
                <div className={`relative aspect-[16/10] bg-ink md:col-span-5 md:aspect-auto md:min-h-[320px] ${i % 2 ? "md:order-2" : ""}`}>
                  <Media
                    name={`service-${s.slug}`}
                    alt={s.title}
                    sizes="(min-width: 768px) 40vw, 100vw"
                    className="absolute inset-0"
                    fallback={<div className="grid-dark absolute inset-0 flex items-center justify-center p-6 transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04] md:p-10"><FloorPlan plan={s.plan} className="h-full w-full" /></div>}
                  />
                </div>
                <div className="flex flex-col justify-between gap-10 p-8 md:col-span-7 md:p-12">
                  <div>
                    <span className="font-mono text-[12px] text-mint-deep">{String(i + 1).padStart(2, "0")}</span>
                    <h2 className="mt-4 text-h3 font-medium">{s.title}</h2>
                    <p className="mt-3 max-w-lg text-[16px] leading-relaxed text-steel-dark">{s.intro}</p>
                  </div>
                  <div className="flex flex-wrap items-end justify-between gap-6 border-t border-ink/[0.08] pt-6">
                    <ul className="flex flex-wrap gap-2">
                      {s.suited.map((x) => (
                        <li key={x} className="rounded-full bg-ink/[0.04] px-3 py-1 text-[12.5px] text-ink/70">{x}</li>
                      ))}
                    </ul>
                    <span className="inline-flex items-center gap-1.5 text-[14px] font-medium">
                      View service <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.75} />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
