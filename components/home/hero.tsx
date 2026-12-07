import { Building } from "@/components/visuals/building";
import { Button } from "@/components/ui/button";
import { hasPhoto, Media } from "@/components/ui/media";
import { FadeIn, MaskLine } from "./hero-motion";

const specs = [
  ["Contracts", "Recurring commercial service"],
  ["Scope", "Documented, task by task"],
  ["Schedule", "Planned around your hours"],
  ["Region", "Metro Vancouver, BC"],
];

export function Hero() {
  const photo = hasPhoto("hero");
  return (
    <section className="grain relative isolate overflow-hidden bg-ink text-paper">
      {photo && (
        <Media name="hero" alt="A modern commercial office interior after evening cleaning" priority className="absolute inset-0 -z-10" fallback={null} />
      )}
      <div className="grid-dark absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_80%_70%_at_70%_40%,black,transparent)]" />
      <div className="absolute -right-40 top-0 -z-10 h-[680px] w-[680px] rounded-full bg-[radial-gradient(circle,rgba(143,228,211,0.10),transparent_65%)]" />

      <div className="container-x relative grid min-h-[100svh] grid-cols-1 items-center gap-10 pb-12 pt-32 lg:grid-cols-12 lg:pb-0 lg:pt-24">
        <div className="relative z-10 lg:col-span-8 lg:col-start-1 lg:row-start-1">
          <FadeIn>
            <div className="eyebrow flex items-center gap-3 text-steel">
              <span className="inline-block size-1.5 bg-mint" />
              Commercial cleaning · Metro Vancouver
            </div>
          </FadeIn>
          <h1 className="mt-8 text-display font-medium">
            <MaskLine delay={0.1}>Facility care.</MaskLine>
            <MaskLine delay={0.22}>
              <span className="text-steel lg:whitespace-nowrap">Under control</span>
              <span className="text-mint">.</span>
            </MaskLine>
          </h1>
          <FadeIn delay={0.5}>
            <p className="mt-8 max-w-[34rem] text-lead text-paper/70 text-pretty">
              Commercial cleaning services designed around consistency, accountability and the standards your workplace deserves.
            </p>
          </FadeIn>
          <FadeIn delay={0.62} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href="/contact" variant="light" size="lg">Request a Facility Assessment</Button>
            <Button href="/services" variant="ghost-dark" size="lg" arrow={false}>Explore Our Services</Button>
          </FadeIn>
        </div>

        {!photo && (
          <FadeIn delay={0.35} className="relative lg:col-span-5 lg:col-start-8 lg:row-start-1">
            <div className="relative mx-auto max-w-[300px] sm:max-w-[400px] lg:ml-auto lg:mr-0 lg:max-w-[460px]">
              <Building className="h-auto w-full" />
            </div>
          </FadeIn>
        )}
      </div>

      <div className="relative border-t border-white/[0.08]">
        <dl className="container-x grid grid-cols-2 lg:grid-cols-4">
          {specs.map(([k, v], i) => (
            <div key={k} className={`border-white/[0.08] py-6 pr-4 ${i % 2 ? "border-l pl-5" : ""} ${i === 2 ? "lg:border-l lg:pl-6" : ""} ${i === 1 || i === 3 ? "lg:pl-6" : ""} ${i > 1 ? "border-t lg:border-t-0" : ""}`}>
              <dt className="eyebrow text-steel">{k}</dt>
              <dd className="mt-2 text-[14.5px] text-paper/85">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
