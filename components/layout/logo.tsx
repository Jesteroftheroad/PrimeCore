import { clsx } from "clsx";

/** Original PrimeCore mark: a registered core within corner brackets — "under control". */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={clsx("size-6", className)} aria-hidden="true" fill="none">
      <path d="M1 7V1h6M17 1h6v6M23 17v6h-6M7 23H1v-6" stroke="currentColor" strokeWidth="1.6" />
      <rect x="7.5" y="7.5" width="9" height="9" fill="#8fe4d3" />
    </svg>
  );
}

export function Logo({ className, compact }: { className?: string; compact?: boolean }) {
  return (
    <span className={clsx("inline-flex items-center gap-3", className)}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="text-[15px] font-semibold tracking-[0.16em]">PRIMECORE</span>
        {!compact && <span className="mt-1 font-mono text-[8.5px] tracking-[0.28em] opacity-60">FACILITY SERVICES</span>}
      </span>
    </span>
  );
}
