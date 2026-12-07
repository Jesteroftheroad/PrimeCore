import { clsx } from "clsx";
import type { ReactNode } from "react";
import { Eyebrow } from "./eyebrow";
import { Reveal } from "./reveal";

export function SectionHeading({
  index,
  eyebrow,
  title,
  lead,
  tone = "light",
  className,
  aside,
}: {
  index?: string;
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  tone?: "light" | "dark";
  className?: string;
  aside?: ReactNode;
}) {
  return (
    <div className={clsx("grid gap-8 md:grid-cols-12 md:gap-6", className)}>
      <div className="md:col-span-3">
        <Reveal>
          <Eyebrow index={index} tone={tone}>{eyebrow}</Eyebrow>
        </Reveal>
      </div>
      <div className="md:col-span-9">
        <Reveal delay={0.05}>
          <h2 className={clsx("text-h2 font-medium text-balance", tone === "dark" ? "text-paper" : "text-ink")}>{title}</h2>
        </Reveal>
        {(lead || aside) && (
          <div className="mt-6 grid gap-6 md:grid-cols-9">
            {lead && (
              <Reveal delay={0.1} className="md:col-span-6">
                <p className={clsx("text-lead text-pretty", tone === "dark" ? "text-steel" : "text-steel-dark")}>{lead}</p>
              </Reveal>
            )}
            {aside && <div className="flex items-end md:col-span-3 md:justify-end">{aside}</div>}
          </div>
        )}
      </div>
    </div>
  );
}
