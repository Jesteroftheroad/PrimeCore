"use client";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { clsx } from "clsx";
import { ArrowUpRight } from "lucide-react";

export type IndustryPanel = {
  slug: string;
  title: string;
  label: string;
  description: string;
  priorities: string[];
  visual: ReactNode;
};

export function IndustriesTabs({ items }: { items: IndustryPanel[] }) {
  const [active, setActive] = useState(0);
  const it = items[active];
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-6">
      <div className="lg:col-span-5">
        <ul role="tablist" aria-label="Industries" aria-orientation="vertical" className="border-t border-ink/10">
          {items.map((x, i) => (
            <li key={x.slug} className="border-b border-ink/10">
              <button
                role="tab"
                aria-selected={i === active}
                aria-controls="industry-panel"
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                className="group flex w-full items-center gap-5 py-5 text-left md:py-6"
              >
                <span className={clsx("font-mono text-[12px] transition-colors", i === active ? "text-mint-deep" : "text-steel")}>0{i + 1}</span>
                <span className={clsx("flex-1 text-[26px] font-medium tracking-[-0.03em] transition-colors duration-300 md:text-[34px]", i === active ? "text-ink" : "text-ink/30 group-hover:text-ink/60")}>
                  {x.title}
                </span>
                <span className={clsx("h-px bg-ink transition-all duration-500 ease-[var(--ease-out-expo)]", i === active ? "w-10" : "w-0")} />
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="lg:col-span-7 lg:pl-10">
        <div id="industry-panel" role="tabpanel" className="relative overflow-hidden rounded-[10px] bg-ink text-paper">
          <AnimatePresence mode="wait">
            <motion.div key={it.slug} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
              <div className="relative aspect-[16/10] w-full">{it.visual}</div>
              <div className="grid gap-8 border-t border-white/[0.08] p-7 md:grid-cols-5 md:p-10">
                <div className="md:col-span-3">
                  <p className="eyebrow text-mint">{it.label}</p>
                  <p className="mt-4 text-[17px] leading-relaxed text-paper/80">{it.description}</p>
                  <Link href={`/industries#${it.slug}`} className="mt-6 inline-flex items-center gap-1.5 text-[14px] text-paper hover:text-mint">
                    <span className="link-underline">How we serve {it.title.toLowerCase()}</span> <ArrowUpRight className="size-4" strokeWidth={1.5} />
                  </Link>
                </div>
                <ul className="space-y-3 md:col-span-2">
                  {it.priorities.map((p) => (
                    <li key={p} className="border-l border-white/15 pl-4 text-[14px] text-paper/70">{p}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
