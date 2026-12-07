import { Phone } from "lucide-react";
import { Button } from "./button";
import { site } from "@/lib/site";

export function CtaBand({ title = "Let’s scope your facility.", lead = "Tell us about your space, schedule and expectations. We’ll come back with a plan built around them." }: { title?: string; lead?: string }) {
  return (
    <section className="bg-paper py-20 md:py-28">
      <div className="container-x">
        <div className="grid items-end gap-10 rounded-[12px] bg-ink p-8 text-paper md:grid-cols-12 md:p-14">
          <div className="md:col-span-7">
            <p className="eyebrow text-mint">Next step</p>
            <h2 className="mt-5 text-h2 font-medium text-balance">{title}</h2>
            <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-paper/65">{lead}</p>
          </div>
          <div className="flex flex-col gap-3 md:col-span-5 md:items-end">
            <Button href="/contact" variant="light" size="lg">Request a Facility Assessment</Button>
            <a href={site.phone.href} className="inline-flex items-center gap-2 py-2 text-[15px] text-paper/75 hover:text-paper">
              <Phone className="size-4 text-mint" strokeWidth={1.75} aria-hidden /> or call <span className="tabular-nums">{site.phone.display}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
