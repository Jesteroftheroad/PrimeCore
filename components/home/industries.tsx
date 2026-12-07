import { industries } from "@/lib/industries";
import { SectionHeading } from "@/components/ui/section-heading";
import { Media } from "@/components/ui/media";
import { FloorPlan } from "@/components/visuals/plans";
import { IndustriesTabs } from "./industries-tabs";

export function IndustriesSection() {
  const items = industries.map((i) => ({
    slug: i.slug,
    title: i.title,
    label: i.label,
    description: i.description,
    priorities: i.priorities,
    visual: (
      <Media
        name={`industry-${i.slug}`}
        alt={`${i.title} facility`}
        sizes="(min-width: 1024px) 55vw, 100vw"
        className="absolute inset-0"
        fallback={
          <div className="grid-dark absolute inset-0 flex items-center justify-center p-6 md:p-12">
            <FloorPlan plan={i.plan} className="h-full w-full" />
          </div>
        }
      />
    ),
  }));
  return (
    <section className="bg-paper py-24 md:py-36" aria-labelledby="industries-title">
      <div className="container-x">
        <SectionHeading
          index="04"
          eyebrow="Industries"
          title={<span id="industries-title">Built for the way <span className="text-steel-dark">your facility works.</span></span>}
          lead="A dental clinic, a distribution centre and a multi-tenant lobby each fail in different ways. Our programs start from those differences."
        />
        <div className="mt-16 md:mt-24">
          <IndustriesTabs items={items} />
        </div>
      </div>
    </section>
  );
}
