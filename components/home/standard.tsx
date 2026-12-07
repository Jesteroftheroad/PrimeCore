import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

const principles = [
  { n: "01", t: "Consistency", d: "Structured cleaning schedules and dependable teams.", p: "Same scope, same standard, every visit." },
  { n: "02", t: "Accountability", d: "Documented cleaning tasks and quality inspections.", p: "Work is checked against what was agreed." },
  { n: "03", t: "Responsiveness", d: "Clear communication and timely issue resolution.", p: "One point of contact. Issues closed, not parked." },
  { n: "04", t: "Precision", d: "Cleaning plans tailored to each facility.", p: "Your floor plan, your hours, your priorities." },
];

export function Standard() {
  return (
    <section className="relative bg-paper py-24 md:py-36" aria-labelledby="standard-title">
      <div className="container-x">
        <SectionHeading
          index="01"
          eyebrow="The PrimeCore Standard"
          title={<span id="standard-title">Clean is the outcome. <span className="text-steel-dark">Control is how we get there.</span></span>}
          lead="Every PrimeCore program is built on four operating principles. They shape how we scope, schedule, staff and review the work in your facility."
        />
        <div className="mt-16 grid border-t border-ink/10 md:mt-24 md:grid-cols-2 lg:grid-cols-4">
          {principles.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.06} className={`group relative border-b border-ink/10 py-10 md:px-8 lg:border-b-0 ${i % 2 ? "md:border-l" : ""} ${i ? "lg:border-l" : "lg:pl-0"} border-ink/10`}>
              <span className="absolute left-0 top-0 h-px w-0 bg-ink transition-[width] duration-700 ease-[var(--ease-out-expo)] group-hover:w-full md:left-8 md:group-hover:w-[calc(100%-4rem)] lg:group-first:left-0" />
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-[13px] text-mint-deep">{p.n}</span>
                <span className="font-mono text-[11px] tracking-[0.14em] text-steel opacity-0 transition-opacity duration-500 group-hover:opacity-100">PRINCIPLE</span>
              </div>
              <h3 className="mt-6 text-h3 font-medium md:mt-24">{p.t}</h3>
              <p className="mt-3 text-[15.5px] leading-relaxed text-ink/80">{p.d}</p>
              <p className="mt-6 border-t border-dashed border-ink/15 pt-4 text-[13.5px] text-steel-dark">{p.p}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
