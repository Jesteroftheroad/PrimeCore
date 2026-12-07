import type { ReactNode } from "react";
import { PageHero } from "./page-hero";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} lead={`Last updated ${updated}.`} />
      <section className="bg-paper py-16 md:py-24">
        <div className="container-x grid gap-10 md:grid-cols-12">
          <div className="md:col-span-8 md:col-start-4">
            <div className="space-y-10 text-[16px] leading-[1.75] text-ink/80 [&_h2]:mb-3 [&_h2]:text-[20px] [&_h2]:font-medium [&_h2]:tracking-[-0.02em] [&_h2]:text-ink [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-1.5">
              {children}
            </div>
            <p className="mt-14 rounded-[8px] bg-ink/[0.04] p-5 text-[13.5px] text-steel-dark">
              This document is provided as a general template and should be reviewed by qualified legal counsel before relying on it.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
