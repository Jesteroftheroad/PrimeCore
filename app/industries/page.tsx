import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { industries } from "@/lib/industries";
import { getService } from "@/lib/services";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { Media } from "@/components/ui/media";
import { FloorPlan } from "@/components/visuals/plans";
import { CtaBand } from "@/components/ui/cta-band";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description: "Commercial cleaning programs for offices, healthcare and dental clinics, retail, commercial properties and warehousing facilities in Metro Vancouver.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Different facilities. The same discipline."
        lead="Every facility type has its own risks, rhythms and expectations. We plan each program around them."
      >
        <ul className="flex flex-wrap gap-2">
          {industries.map((i) => (
            <li key={i.slug}>
              <a href={`#${i.slug}`} className="inline-flex rounded-full px-3.5 py-1.5 text-[13.5px] text-paper/75 ring-1 ring-white/15 transition hover:text-paper hover:ring-white/40">{i.title}</a>
            </li>
          ))}
        </ul>
      </PageHero>

      <div className="bg-paper">
        {industries.map((ind, idx) => (
          <section key={ind.slug} id={ind.slug} className="scroll-mt-20 border-b border-ink/[0.08] py-20 md:py-28" aria-labelledby={`${ind.slug}-t`}>
            <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-6">
              <div className={`lg:col-span-6 ${idx % 2 ? "lg:order-2 lg:col-start-7" : ""}`}>
                <Reveal>
                  <Media
                    name={`industry-${ind.slug}`}
                    alt={`${ind.title} facility`}
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="aspect-[4/3] rounded-[10px] bg-ink"
                    fallback={<div className="grid-dark flex h-full items-center justify-center p-6 md:p-10"><FloorPlan plan={ind.plan} className="h-full w-full" /></div>}
                  />
                </Reveal>
              </div>
              <div className={`flex flex-col justify-center lg:col-span-5 ${idx % 2 ? "lg:order-1" : "lg:col-start-8"}`}>
                <Reveal><p className="eyebrow flex items-center gap-3 text-steel-dark"><span className="text-mint-deep">{String(idx + 1).padStart(2, "0")}</span>{ind.label}</p></Reveal>
                <Reveal delay={0.05}><h2 id={`${ind.slug}-t`} className="mt-5 text-h2 font-medium">{ind.title}</h2></Reveal>
                <Reveal delay={0.1}><p className="mt-5 text-lead text-steel-dark">{ind.description}</p></Reveal>
                <Reveal delay={0.15}>
                  <div className="mt-10 grid gap-8 sm:grid-cols-2">
                    <div>
                      <p className="eyebrow text-steel-dark">Priorities</p>
                      <ul className="mt-4 space-y-2.5">
                        {ind.priorities.map((p) => (
                          <li key={p} className="flex gap-3 text-[14.5px] text-ink/80"><span className="mt-[9px] h-px w-3 shrink-0 bg-mint-deep" />{p}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="eyebrow text-steel-dark">Relevant services</p>
                      <ul className="mt-4 space-y-2.5">
                        {ind.services.map((slug) => {
                          const s = getService(slug)!;
                          return (
                            <li key={slug}>
                              <Link href={`/services/${slug}`} className="group inline-flex items-center gap-1 text-[14.5px] font-medium">
                                <span className="link-underline">{s.title}</span>
                                <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.75} />
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>
        ))}
      </div>
      <CtaBand />
    </>
  );
}
