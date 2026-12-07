import { Hero } from "@/components/home/hero";
import { Standard } from "@/components/home/standard";
import { ServicesSection } from "@/components/home/services";
import { Method } from "@/components/home/method";
import { IndustriesSection } from "@/components/home/industries";
import { Quality } from "@/components/home/quality";
import { ServiceArea } from "@/components/home/service-area";
import { FinalCta } from "@/components/home/final-cta";

export default function Home() {
  return (
    <>
      <Hero />
      <Standard />
      <ServicesSection />
      <Method />
      <IndustriesSection />
      <Quality />
      <ServiceArea />
      <FinalCta />
    </>
  );
}
