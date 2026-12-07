"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { clsx } from "clsx";
import { Eyebrow } from "@/components/ui/eyebrow";
import { steps } from "@/lib/method";


export function Method() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || reduce || !inView) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % steps.length), 5200);
    return () => clearTimeout(t);
  }, [active, paused, reduce, inView]);

  const s = steps[active];

  return (
    <section className="grain relative overflow-hidden bg-ink py-24 text-paper md:py-36" aria-labelledby="method-title">
      <div className="grid-dark absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]" />
      <div className="container-x relative" ref={ref}>
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-3"><Eyebrow index="03" tone="dark">The PrimeCore Method</Eyebrow></div>
          <div className="md:col-span-9">
            <h2 id="method-title" className="text-h1 font-medium text-balance">
              A closed loop, <span className="text-steel">not a cleaning visit.</span>
            </h2>
            <p className="mt-6 max-w-xl text-lead text-steel">
              Five stages turn a facility into a managed program — and keep it improving after the first night of service.
            </p>
          </div>
        </div>

        <div className="mt-16 md:mt-24" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
          {/* timeline rail */}
          <div role="tablist" aria-label="PrimeCore Method stages" className="relative grid grid-cols-5">
            <div className="absolute left-0 right-[20%] top-[11px] h-px bg-white/10" />
            <motion.div
              className="absolute left-0 top-[11px] h-px bg-mint"
              animate={{ width: `${(active / (steps.length - 1)) * 80}%` }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            />
            {steps.map((st, i) => (
              <button
                key={st.n}
                role="tab"
                id={`method-tab-${i}`}
                aria-selected={i === active}
                aria-controls="method-panel"
                onClick={() => setActive(i)}
                className="group relative flex flex-col items-start text-left"
              >
                <span className={clsx("relative z-10 flex size-[23px] items-center justify-center rounded-full border transition-colors duration-500", i <= active ? "border-mint bg-ink" : "border-white/25 bg-ink group-hover:border-white/60")}>
                  <span className={clsx("size-[7px] rounded-full transition-all duration-500", i === active ? "scale-100 bg-mint" : i < active ? "scale-75 bg-mint/70" : "scale-50 bg-white/30")} />
                </span>
                <span className={clsx("mt-5 font-mono text-[11px] tracking-[0.14em] transition-colors", i === active ? "text-mint" : "text-steel")}>{st.n}</span>
                <span className={clsx("mt-1.5 text-[15px] font-medium tracking-[-0.01em] transition-colors sm:text-xl md:text-2xl", i === active ? "text-paper" : "text-paper/45 group-hover:text-paper/80")}>{st.t}</span>
                {i === active && !paused && !reduce && inView && (
                  <motion.span key={`p${active}`} className="mt-3 hidden h-px bg-white/40 sm:block" initial={{ width: 0 }} animate={{ width: 64 }} transition={{ duration: 5.2, ease: "linear" }} />
                )}
              </button>
            ))}
          </div>

          {/* panel */}
          <div id="method-panel" role="tabpanel" aria-labelledby={`method-tab-${active}`} className="mt-14 grid gap-px overflow-hidden rounded-[10px] bg-white/[0.08] ring-1 ring-white/[0.08] md:grid-cols-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="contents"
              >
                <div className="bg-ink p-8 md:col-span-5 md:p-12">
                  <div className="flex items-baseline gap-4">
                    <span className="text-[88px] font-medium leading-none tracking-[-0.06em] text-white/[0.08] md:text-[120px]">{s.n}</span>
                  </div>
                  <h3 className="mt-6 text-h2 font-medium">{s.t}</h3>
                  <p className="mt-4 max-w-sm text-lead text-paper/70">{s.d}</p>
                </div>
                <div className="bg-slate/60 p-8 md:col-span-4 md:p-12">
                  <p className="eyebrow text-steel">What happens</p>
                  <ul className="mt-6 space-y-4">
                    {s.detail.map((d) => (
                      <li key={d} className="flex gap-3 text-[15px] text-paper/85">
                        <span className="mt-[9px] h-px w-3 shrink-0 bg-mint" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col justify-between bg-slate/60 p-8 md:col-span-3 md:p-12">
                  <div>
                    <p className="eyebrow text-steel">Output</p>
                    <p className="mt-6 text-xl font-medium tracking-[-0.02em]">{s.out}</p>
                  </div>
                  <div className="mt-10 flex gap-1.5" aria-hidden>
                    {steps.map((_, i) => (
                      <span key={i} className={clsx("h-1 flex-1 rounded-full transition-colors duration-500", i <= active ? "bg-mint" : "bg-white/10")} />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          <p className="mt-6 font-mono text-[11px] tracking-[0.14em] text-steel">
            STAGE 05 FEEDS BACK INTO STAGE 02 — THE PROGRAM IS REVIEWED, NOT SET AND FORGOTTEN.
          </p>
        </div>
      </div>
    </section>
  );
}
