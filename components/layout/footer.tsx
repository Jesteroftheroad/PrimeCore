import Link from "next/link";
import { Phone } from "lucide-react";
import { site, serviceAreas } from "@/lib/site";
import { services } from "@/lib/services";
import { industries } from "@/lib/industries";
import { Logo } from "./logo";
import { Button } from "@/components/ui/button";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative bg-ink pb-28 text-paper lg:pb-0">
      <div className="container-x">
        <div className="grid gap-12 border-b border-white/[0.08] py-16 md:grid-cols-12 md:py-20">
          <div className="md:col-span-4">
            <Logo />
            <p className="mt-6 max-w-xs text-[15px] leading-relaxed text-steel">{site.positioning}</p>
            <div className="mt-8 flex flex-col gap-4">
              <a href={site.phone.href} className="group inline-flex items-center gap-3 text-2xl font-medium tracking-[-0.02em] tabular-nums">
                <Phone className="size-5 text-mint" strokeWidth={1.5} aria-hidden />
                <span className="link-underline">{site.phone.display}</span>
              </a>
              <div>
                <Button href="/contact" variant="light" size="sm">Request a Quote</Button>
              </div>
            </div>
          </div>
          <FooterCol title="Services" className="md:col-span-3">
            {services.map((s) => (
              <FooterLink key={s.slug} href={`/services/${s.slug}`}>{s.title}</FooterLink>
            ))}
          </FooterCol>
          <FooterCol title="Industries" className="md:col-span-2">
            {industries.map((i) => (
              <FooterLink key={i.slug} href={`/industries#${i.slug}`}>{i.title}</FooterLink>
            ))}
          </FooterCol>
          <FooterCol title="Service area" className="md:col-span-2">
            {serviceAreas.map((a) => (
              <li key={a} className="text-[14px] text-paper/70">{a}</li>
            ))}
          </FooterCol>
          <FooterCol title="Company" className="md:col-span-1">
            <FooterLink href="/approach">Approach</FooterLink>
            <FooterLink href="/about">About</FooterLink>
            <FooterLink href="/contact">Contact</FooterLink>
          </FooterCol>
        </div>
        <div className="flex flex-col gap-4 py-8 text-[13px] text-steel md:flex-row md:items-center md:justify-between">
          <p>© {year} {site.legalName}. {site.region}.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-paper">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-paper">Terms</Link>
          </div>
        </div>
      </div>
      <div aria-hidden className="pointer-events-none select-none overflow-hidden border-t border-white/[0.06]">
        <div className="container-x">
          <p className="translate-y-[18%] text-[16.5vw] font-semibold leading-none tracking-[-0.06em] text-white/[0.035] xl:text-[218px]">PRIMECORE</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h3 className="eyebrow text-steel">{title}</h3>
      <ul className="mt-5 space-y-3">{children}</ul>
    </div>
  );
}
function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-[14px] text-paper/70 transition-colors hover:text-paper">{children}</Link>
    </li>
  );
}
