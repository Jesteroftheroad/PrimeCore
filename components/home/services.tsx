import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/services";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Media } from "@/components/ui/media";
import { FloorPlan } from "@/components/visuals/plans";
import { Button } from "@/components/ui/button";

export function ServicesSection() {
  const [lead, second, ...rest] = services;
  return (
    <section className="bg-paper pb-24 md:pb-36" aria-labelledby="services-title">
      <div className="container-x">
        <SectionHeading
          index="02"
          eyebrow="Services"
          title={<span id="services-title">Six disciplines. One operating standard.</span>}
          lead="Each service is delivered with a written scope, a defined schedule and the same inspection discipline — adapted to the realities of your facility."
          aside={<Button href="/services" variant="ghost-light" size="md">All services</Button>}
        />

        <div className="mt-16 grid gap-4 md:mt-20 lg:grid-cols-12">
          {[lead, second].map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.08} className={i === 0 ? "lg:col-span-7" : "lg:col-span-5"}>
              <Link href={`/services/${s.slug}`} className="group relative flex h-full min-h-[460px] flex-col overflow-hidden rounded-[10px] bg-ink text-paper md:min-h-[540px]">
                <Media
                  name={`service-${s.slug}`}
                  alt={s.title}
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="absolute inset-0"
                  fallback={
                    <div className="absolute inset-0 flex items-center justify-center p-8 pb-40 transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.03] md:p-14 md:pb-44">
                      <FloorPlan plan={s.plan} className="max-w-[560px] opacity-90" />
                    </div>
                  }
                />
                <div className="relative mt-auto flex items-end justify-between gap-6 bg-gradient-to-t from-ink via-ink/90 to-transparent p-7 pt-20 md:p-10 md:pt-24">
                  <div>
                    <span className="eyebrow text-mint">0{i + 1}</span>
                    <h3 className="mt-3 text-h3 font-medium">{s.title}</h3>
                    <p className="mt-2 max-w-md text-[15px] text-paper/65">{s.summary}</p>
                  </div>
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full ring-1 ring-white/20 transition-all duration-500 group-hover:bg-mint group-hover:text-ink group-hover:ring-mint">
                    <ArrowUpRight className="size-4" strokeWidth={1.75} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <ul className="mt-4 grid border-t border-ink/10 md:grid-cols-2">
          {rest.map((s, i) => (
            <li key={s.slug} className={`border-b border-ink/10 ${i % 2 ? "md:border-l md:pl-8" : "md:pr-8"}`}>
              <Link href={`/services/${s.slug}`} className="group grid grid-cols-[3rem_1fr_auto] items-center gap-4 py-7">
                <span className="font-mono text-[13px] text-steel-dark">0{i + 3}</span>
                <span>
                  <span className="block text-[19px] font-medium tracking-[-0.02em] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1">{s.title}</span>
                  <span className="mt-1 block text-[14px] text-steel-dark">{s.summary}</span>
                </span>
                <ArrowUpRight className="size-5 text-steel transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" strokeWidth={1.5} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
