import { clsx } from "clsx";
import type { ReactNode } from "react";

export function Eyebrow({ children, index, tone = "light", className }: { children: ReactNode; index?: string; tone?: "light" | "dark"; className?: string }) {
  return (
    <div className={clsx("eyebrow flex items-center gap-3", tone === "dark" ? "text-steel" : "text-steel-dark", className)}>
      {index && <span className={tone === "dark" ? "text-mint" : "text-mint-deep"}>{index}</span>}
      {index && <span className={clsx("h-px w-8", tone === "dark" ? "bg-white/20" : "bg-ink/20")} />}
      <span>{children}</span>
    </div>
  );
}
