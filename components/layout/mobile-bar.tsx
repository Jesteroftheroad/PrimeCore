"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";

/** Persistent mobile action bar: Call Us + Request a Quote. */
export function MobileBar() {
  const pathname = usePathname();
  if (pathname === "/contact") return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink/90 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl lg:hidden">
      <div className="grid grid-cols-2 gap-2">
        <a href={site.phone.href} className="flex h-12 items-center justify-center gap-2 rounded-md bg-mint text-[15px] font-medium text-ink">
          <Phone className="size-4" strokeWidth={2} aria-hidden /> Call Us
        </a>
        <Link href="/contact" className="flex h-12 items-center justify-center gap-1.5 rounded-md bg-paper text-[15px] font-medium text-ink">
          Request a Quote <ArrowUpRight className="size-4" strokeWidth={1.75} aria-hidden />
        </Link>
      </div>
    </div>
  );
}
