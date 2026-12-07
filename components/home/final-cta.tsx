import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/lib/site";

export function FinalCta() {
  return (
    <section className="grain relative isolate overflow-hidden bg-ink text-paper" aria-labelledby="cta-title">
      <div className="grid-dark absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_60%_80%_at_50%_100%,black,transparent)]" />
      <div className="absolute bottom-0 left-1/2 -z-10 h-[420px] w-[900px] -translate-x-1/2 translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(143,228,211,0.14),transparent)]" />
      <div className="container-x py-28 md:py-44">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <p className="eyebrow text-steel">Facility assessment</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="cta-title" className="mt-8 text-h1 font-medium text-balance">
              Your facility deserves a higher standard.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-6 max-w-xl text-lead text-paper/65">
              Tell us about your workplace. We&apos;ll help you develop a cleaning plan that works.
            </p>
          </Reveal>
          <Reveal delay={0.15} className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href="/contact" variant="light" size="lg">Request a Facility Assessment</Button>
            <a href={site.phone.href} className="inline-flex h-[52px] items-center gap-2.5 px-4 text-[15.5px] text-paper/80 transition-colors hover:text-paper">
              <Phone className="size-4 text-mint" strokeWidth={1.75} aria-hidden />
              <span className="tabular-nums">{site.phone.display}</span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
