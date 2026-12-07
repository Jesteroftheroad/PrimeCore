"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { clsx } from "clsx";
import { Check, Info } from "lucide-react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";

const initial = [
  { area: "Entry and reception areas", note: "Glass, desk, seating, mats", done: true },
  { area: "Workstations and common areas", note: "Surfaces, high-touch points", done: true },
  { area: "Washrooms", note: "Fixtures, consumables, floors", done: true },
  { area: "Floors and surfaces", note: "Vacuum, mop, spot clean", done: false },
  { area: "Waste disposal", note: "Waste and recycling removed", done: false },
  { area: "Final inspection", note: "Walk-through against scope", done: false },
];

const pillars = [
  { t: "Documented scope", d: "Every task, area and frequency is written down before service begins — so expectations are shared, not assumed." },
  { t: "Checklist-based delivery", d: "Teams work from a facility-specific checklist, giving each visit the same structure." },
  { t: "Quality inspections", d: "Completed work is reviewed against the agreed checklist, and gaps are corrected." },
  { t: "Feedback loop", d: "Your comments are logged and addressed, and the scope is refined as your needs change." },
];

export function Quality() {
  const [items, setItems] = useState(initial);
  const done = items.filter((i) => i.done).length;
  const pct = Math.round((done / items.length) * 100);
  return (
    <section className="relative bg-[#eceee9] py-24 md:py-36" aria-labelledby="quality-title">
      <div className="grid-light absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_50%,black,transparent_70%)]" />
      <div className="container-x relative grid gap-16 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-5">
          <Reveal><Eyebrow index="05">Quality & Accountability</Eyebrow></Reveal>
          <Reveal delay={0.05}>
            <h2 id="quality-title" className="mt-8 text-h2 font-medium text-balance">
              If it isn&apos;t defined, <span className="text-steel-dark">it can&apos;t be delivered.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lead text-steel-dark">
              Quality isn&apos;t a promise on a website. It&apos;s a system of written scopes, structured checklists and regular review.
            </p>
          </Reveal>
          <dl className="mt-12 border-t border-ink/10">
            {pillars.map((p, i) => (
              <Reveal key={p.t} delay={0.04 * i}>
                <div className="grid grid-cols-[2.5rem_1fr] border-b border-ink/10 py-5">
                  <span className="font-mono text-[12px] text-mint-deep">0{i + 1}</span>
                  <div>
                    <dt className="text-[16px] font-medium tracking-[-0.01em]">{p.t}</dt>
                    <dd className="mt-1.5 text-[14.5px] leading-relaxed text-steel-dark">{p.d}</dd>
                  </div>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal delay={0.1}>
            <div className="relative">
              <div className="mb-3 flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-steel-dark">
                <Info className="size-3.5" strokeWidth={1.75} aria-hidden />
                ILLUSTRATIVE DESIGN CONCEPT — SAMPLE CHECKLIST
              </div>
              <div className="overflow-hidden rounded-[12px] bg-white shadow-[0_1px_0_rgba(16,25,35,0.04),0_30px_80px_-30px_rgba(16,25,35,0.35)] ring-1 ring-ink/[0.08]">
                <div className="flex items-center justify-between border-b border-ink/[0.07] px-6 py-4">
                  <div className="flex items-center gap-3">
                    <span className="flex gap-1.5" aria-hidden>
                      <span className="size-2.5 rounded-full bg-ink/10" />
                      <span className="size-2.5 rounded-full bg-ink/10" />
                      <span className="size-2.5 rounded-full bg-ink/10" />
                    </span>
                    <span className="text-[13px] font-medium">Service checklist</span>
                  </div>
                  <span className="rounded-full bg-ink/[0.05] px-2.5 py-1 font-mono text-[10.5px] tracking-[0.08em] text-steel-dark">SAMPLE FACILITY · LEVEL 2</span>
                </div>
                <div className="px-6 pb-2 pt-6">
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="eyebrow text-steel-dark">Visit progress</p>
                      <p className="mt-2 text-[44px] font-medium leading-none tracking-[-0.04em] tabular-nums">
                        {done}<span className="text-steel">/{items.length}</span>
                      </p>
                    </div>
                    <p className="font-mono text-[12px] text-steel-dark tabular-nums">{pct}%</p>
                  </div>
                  <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-ink/[0.06]">
                    <motion.div className="h-full rounded-full bg-ink" animate={{ width: `${pct}%` }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} />
                  </div>
                </div>
                <ul className="mt-4">
                  {items.map((it, i) => (
                    <li key={it.area} className="border-t border-ink/[0.06]">
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={it.done}
                        onClick={() => setItems((xs) => xs.map((x, j) => (j === i ? { ...x, done: !x.done } : x)))}
                        className="flex w-full items-center gap-4 px-6 py-4 text-left transition-colors hover:bg-ink/[0.02]"
                      >
                        <span className={clsx("flex size-5 shrink-0 items-center justify-center rounded-[5px] border transition-all duration-300", it.done ? "border-ink bg-ink text-mint" : "border-ink/25 bg-white")}>
                          {it.done && <Check className="size-3.5" strokeWidth={2.5} />}
                        </span>
                        <span className="flex-1">
                          <span className={clsx("block text-[14.5px] font-medium transition-colors", it.done ? "text-ink" : "text-ink/80")}>{it.area}</span>
                          <span className="block text-[12.5px] text-steel-dark">{it.note}</span>
                        </span>
                        <span className={clsx("font-mono text-[10.5px] tracking-[0.1em]", it.done ? "text-mint-deep" : "text-steel")}>
                          {it.done ? "COMPLETE" : i === items.length - 1 ? "REVIEW" : "PENDING"}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="mt-4 max-w-md text-[12.5px] leading-relaxed text-steel-dark">
                Interactive illustration only — tap an item to toggle it. Actual checklists are written for each facility as part of its scope of work.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
