"use client";
import { useState } from "react";
import { clsx } from "clsx";
import { serviceAreas } from "@/lib/site";
import { RegionMap } from "@/components/visuals/region-map";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";

export function ServiceArea() {
  const [active, setActive] = useState<string | null>(null);
  return (
    <section className="relative overflow-hidden bg-slate py-24 text-paper md:py-36" aria-labelledby="area-title">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-4">
          <Reveal><Eyebrow index="06" tone="dark">Service Area</Eyebrow></Reveal>
          <Reveal delay={0.05}>
            <h2 id="area-title" className="mt-8 text-h2 font-medium text-balance">
              Metro Vancouver, <span className="text-steel">British Columbia.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lead text-steel">
              We serve commercial facilities across seven municipalities in the Lower Mainland.
            </p>
          </Reveal>
          <ul className="mt-10 border-t border-white/[0.08]">
            {serviceAreas.map((a, i) => (
              <li key={a}>
                <button
                  type="button"
                  onMouseEnter={() => setActive(a)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(a)}
                  onBlur={() => setActive(null)}
                  className="flex w-full items-center justify-between border-b border-white/[0.08] py-3.5 text-left"
                >
                  <span className={clsx("text-[17px] tracking-[-0.01em] transition-colors", active === a ? "text-paper" : "text-paper/70")}>{a}</span>
                  <span className={clsx("font-mono text-[11px] transition-colors", active === a ? "text-mint" : "text-steel/60")}>{String(i + 1).padStart(2, "0")}</span>
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[13.5px] text-steel">Facility outside these areas? <a href="/contact" className="text-paper underline decoration-white/30 underline-offset-4 hover:decoration-mint">Ask us</a>.</p>
        </div>
        <Reveal delay={0.1} className="lg:col-span-8 lg:pl-10">
          <div className="relative overflow-hidden rounded-[10px] bg-ink p-4 ring-1 ring-white/[0.08] md:p-8">
            <div className="mb-4 flex items-center justify-between font-mono text-[10.5px] tracking-[0.14em] text-steel">
              <span>METRO VANCOUVER · SERVICE COVERAGE</span>
              <span>SCHEMATIC</span>
            </div>
            <RegionMap active={active} onHover={setActive} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
