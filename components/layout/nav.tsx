"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { clsx } from "clsx";
import { Phone, Menu, X, ArrowUpRight } from "lucide-react";
import { nav, site } from "@/lib/site";
import { Logo } from "./logo";
import { Button } from "@/components/ui/button";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-mint focus:px-3 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <div
        className={clsx(
          "transition-[background,border-color,backdrop-filter] duration-500",
          scrolled || open ? "border-b border-white/[0.08] bg-ink/80 backdrop-blur-xl backdrop-saturate-150" : "border-b border-transparent bg-transparent",
        )}
      >
        <nav aria-label="Primary" className={clsx("container-x flex items-center justify-between text-paper transition-[height] duration-500", scrolled ? "h-16" : "h-20")}>
          <Link href="/" aria-label="PrimeCore Facility Services — home" className="shrink-0">
            <Logo />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={clsx(
                      "relative rounded-md px-3.5 py-2 text-[14px] tracking-[-0.005em] transition-colors",
                      active ? "text-paper" : "text-paper/65 hover:text-paper",
                    )}
                  >
                    {item.label}
                    {active && <span className="absolute inset-x-3.5 -bottom-px h-px bg-mint" />}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden items-center gap-5 lg:flex">
            <a href={site.phone.href} className="group flex items-center gap-2 text-[14px] text-paper/80 transition-colors hover:text-paper" aria-label={`Call PrimeCore at ${site.phone.display}`}>
              <Phone className="size-3.5 text-mint" strokeWidth={1.75} aria-hidden />
              <span className="tabular-nums tracking-[0.01em]">{site.phone.display}</span>
            </a>
            <Button href="/contact" variant="light" size="sm">
              Request a Quote
            </Button>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <a href={site.phone.href} className="inline-flex h-9 items-center gap-1.5 rounded-md bg-mint px-3 text-[13px] font-medium text-ink" aria-label={`Call us at ${site.phone.display}`}>
              <Phone className="size-3.5" strokeWidth={2} aria-hidden /> Call Us
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex size-9 items-center justify-center rounded-md ring-1 ring-inset ring-white/15"
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-ink text-paper lg:hidden"
          >
            <div className="container-x flex min-h-full flex-col pb-10 pt-6">
              <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {nav.map((item, i) => (
                  <motion.li key={item.href} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i + 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
                    <Link href={item.href} className="flex items-center justify-between py-5 text-2xl font-medium tracking-[-0.02em]">
                      {item.label}
                      <ArrowUpRight className="size-5 text-steel" strokeWidth={1.5} />
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-auto grid gap-3 pt-10">
                <Button href={site.phone.href} variant="ghost-dark" size="lg" arrow={false}>
                  Call {site.phone.display}
                </Button>
                <Button href="/contact" variant="light" size="lg">
                  Request a Quote
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
