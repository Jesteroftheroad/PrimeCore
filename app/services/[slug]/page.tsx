import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { services, getService } from "@/lib/services";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { Media } from "@/components/ui/media";
import { FloorPlan } from "@/components/visuals/plans";
import { CtaBand } from "@/components/ui/cta-band";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { steps } from "@/lib/method";
import { site } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: `${s.title} in Metro Vancouver`,
    description: `${s.summary} PrimeCore Facility Services — ${s.title.toLowerCase()} across Vancouver, Burnaby, Richmond, Surrey and the North Shore.`,
    alternates: { canonical: `/services/${s.slug}` },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const others = services.filter((x) => x.slug !== s.slug).slice(0, 3);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    description: s.summary,
    areaServed: "Metro Vancouver, British Columbia",
    provider: { "@type": "ProfessionalService", name: site.legalName, telephone: site.phone.e164 },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        eyebrow="Service"
        title={s.title}
        lead={s.intro}
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: s.short }]}
        aside={
          <Media
            name={`service-${s.slug}`}
            alt={s.title}
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="aspect-[4/3] rounded-[10px] ring-1 ring-white/[0.08]"
            priority
            fallback={<div className="flex h-full items-center justify-center bg-slate/40 p-6"><FloorPlan plan={s.plan} className="h-full w-full" /></div>}
          />
        }
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href={`/contact?service=${s.slug}`} variant="light" size="lg">Request a Quote</Button>
          <Button href={site.phone.href} variant="ghost-dark" size="lg" arrow={false}>Call {site.phone.display}</Button>
        </div>
      </PageHero>

      <section className="bg-paper py-20 md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal><Eyebrow index="01">Typical scope</Eyebrow></Reveal>
            <Reveal delay={0.05}><h2 className="mt-6 text-h2 font-medium text-balance">What a program can include.</h2></Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 text-[16px] leading-relaxed text-steel-dark">
                A representative starting point. Your final scope of work is written after a facility assessment and reflects your space, priorities and budget.
              </p>
            </Reveal>
          </div>
          <div className="grid gap-px overflow-hidden rounded-[10px] bg-ink/[0.08] ring-1 ring-ink/[0.08] sm:grid-cols-2 lg:col-span-8">
            {s.scope.map((g, i) => (
              <Reveal key={g.area} delay={i * 0.04} className="bg-paper p-7 md:p-9">
                <div className="flex items-baseline justify-between">
                  <h3 className="text-[18px] font-medium tracking-[-0.015em]">{g.area}</h3>
                  <span className="font-mono text-[11px] text-steel">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <ul className="mt-5 space-y-2.5">
                  {g.tasks.map((t) => (
                    <li key={t} className="flex gap-3 text-[14.5px] text-ink/75">
                      <span className="mt-[9px] h-px w-3 shrink-0 bg-mint-deep" />{t}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-20 text-paper md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow index="02" tone="dark">Planning considerations</Eyebrow>
            <ul className="mt-8 space-y-5">
              {s.considerations.map((c) => (
                <li key={c} className="border-l border-mint/60 pl-5 text-[16px] leading-relaxed text-paper/80">{c}</li>
              ))}
            </ul>
            <div className="mt-12">
              <Eyebrow tone="dark">Well suited to</Eyebrow>
              <ul className="mt-5 flex flex-wrap gap-2">
                {s.suited.map((x) => (
                  <li key={x} className="rounded-full px-3 py-1 text-[13px] text-paper/75 ring-1 ring-white/15">{x}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <Eyebrow index="03" tone="dark">How it’s delivered</Eyebrow>
            <ol className="mt-8 border-t border-white/[0.08]">
              {steps.map((st) => (
                <li key={st.n} className="grid grid-cols-[3rem_8rem_1fr] items-baseline gap-4 border-b border-white/[0.08] py-5 max-sm:grid-cols-[2.5rem_1fr]">
                  <span className="font-mono text-[12px] text-mint">{st.n}</span>
                  <span className="text-[18px] font-medium">{st.t}</span>
                  <span className="text-[14.5px] text-steel max-sm:col-start-2">{st.d}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-paper pt-20 md:pt-28">
        <div className="container-x">
          <Eyebrow>Related services</Eyebrow>
          <ul className="mt-8 grid border-t border-ink/10 md:grid-cols-3">
            {others.map((o, i) => (
              <li key={o.slug} className={`border-b border-ink/10 ${i ? "md:border-l md:pl-8" : ""} md:pr-8`}>
                <Link href={`/services/${o.slug}`} className="group flex h-full flex-col justify-between gap-6 py-8">
                  <span className="text-[19px] font-medium tracking-[-0.02em]">{o.title}</span>
                  <span className="flex items-end justify-between gap-6 text-[14px] text-steel-dark">
                    <span>{o.summary}</span>
                    <ArrowUpRight className="size-4 shrink-0 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.5} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand title={`Scope your ${s.short.toLowerCase()} program.`} />
    </>
  );
}
