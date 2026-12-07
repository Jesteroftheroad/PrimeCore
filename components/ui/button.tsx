import Link from "next/link";
import { clsx } from "clsx";
import { ArrowUpRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "light" | "ghost-dark" | "ghost-light" | "mint";

const styles: Record<Variant, string> = {
  primary: "bg-ink text-paper hover:bg-slate",
  light: "bg-paper text-ink hover:bg-white",
  mint: "bg-mint text-ink hover:bg-[#a6eee0]",
  "ghost-dark": "text-paper ring-1 ring-inset ring-white/20 hover:ring-white/50 hover:bg-white/[0.04]",
  "ghost-light": "text-ink ring-1 ring-inset ring-ink/15 hover:ring-ink/40",
};

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  arrow = true,
  className,
  ...rest
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: "sm" | "md" | "lg";
  arrow?: boolean;
  className?: string;
} & Omit<ComponentProps<typeof Link>, "href" | "className">) {
  const isExternal = href.startsWith("tel:") || href.startsWith("http");
  const cls = clsx(
    "group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[6px] font-medium tracking-[-0.01em] transition-[background,box-shadow,color] duration-300",
    size === "sm" && "h-9 px-3.5 text-[13px]",
    size === "md" && "h-11 px-5 text-[14.5px]",
    size === "lg" && "h-[52px] px-6 text-[15.5px]",
    styles[variant],
    className,
  );
  const inner = (
    <>
      <span>{children}</span>
      {arrow && (
        <ArrowUpRight
          aria-hidden
          className="size-4 -mr-0.5 transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={1.75}
        />
      )}
    </>
  );
  if (isExternal) {
    return (
      <a href={href} className={cls}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {inner}
    </Link>
  );
}
