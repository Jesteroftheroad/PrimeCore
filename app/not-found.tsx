import { PageHero } from "@/components/ui/page-hero";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <PageHero eyebrow="404" title="This area isn’t on the floor plan." lead="The page you’re looking for doesn’t exist or has moved.">
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button href="/" variant="light">Back to home</Button>
        <Button href="/services" variant="ghost-dark" arrow={false}>View services</Button>
      </div>
    </PageHero>
  );
}
