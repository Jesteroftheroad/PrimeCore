import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { FadeIn, MaskLine } from "@/components/home/hero-motion";

export function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
  children,
  aside,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  crumbs?: { label: string; href?: string }[];
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="grain relative isolate overflow-hidden bg-ink text-paper">
      <div className="grid-dark absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_90%_at_80%_0%,black,transparent)]" />
      <div className="container-x grid gap-12 pb-16 pt-36 md:pb-24 md:pt-44 lg:grid-cols-12">
        <div className={aside ? "lg:col-span-7" : "lg:col-span-10"}>
          {crumbs && (
            <FadeIn>
              <nav aria-label="Breadcrumb" className="mb-8">
                <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-steel">
                  {crumbs.map((c, i) => (
                    <li key={c.label} className="flex items-center gap-1.5">
                      {c.href ? <Link href={c.href} className="hover:text-paper">{c.label}</Link> : <span aria-current="page" className="text-paper/80">{c.label}</span>}
                      {i < crumbs.length - 1 && <ChevronRight className="size-3.5 opacity-60" aria-hidden />}
                    </li>
                  ))}
                </ol>
              </nav>
            </FadeIn>
          )}
          <FadeIn>
            <p className="eyebrow flex items-center gap-3 text-steel"><span className="inline-block size-1.5 bg-mint" />{eyebrow}</p>
          </FadeIn>
          <h1 className="mt-7 text-h1 font-medium text-balance">
            <MaskLine delay={0.08}>{title}</MaskLine>
          </h1>
          {lead && (
            <FadeIn delay={0.3}>
              <p className="mt-7 max-w-2xl text-lead text-paper/65 text-pretty">{lead}</p>
            </FadeIn>
          )}
          {children && <FadeIn delay={0.4} className="mt-10">{children}</FadeIn>}
        </div>
        {aside && <FadeIn delay={0.25} className="lg:col-span-5">{aside}</FadeIn>}
      </div>
    </section>
  );
}
