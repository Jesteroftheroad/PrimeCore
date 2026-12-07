import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/legal";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of Use", alternates: { canonical: "/terms" } };

export default function Terms() {
  return (
    <LegalPage title="Terms of Use" updated="December 2026">
      <section>
        <h2>Use of this website</h2>
        <p>This website is provided by {site.legalName} for general information about our commercial cleaning services. By using it, you agree to these terms.</p>
      </section>
      <section>
        <h2>Information only</h2>
        <p>Service descriptions, scopes and illustrations on this site are general and representative. Illustrations such as floor plans and checklist interfaces are design concepts, not depictions of specific client facilities or systems. The services we provide to you are defined only by a written agreement or proposal.</p>
      </section>
      <section>
        <h2>Quote requests</h2>
        <p>Submitting a quote request does not create a contract. Quotes and proposals are subject to a facility assessment and written confirmation.</p>
      </section>
      <section>
        <h2>Intellectual property</h2>
        <p>The PrimeCore name, logo, site design and content are owned by or licensed to {site.legalName} and may not be reproduced without permission.</p>
      </section>
      <section>
        <h2>Limitation of liability</h2>
        <p>The website is provided “as is”. To the extent permitted by law, we are not liable for any loss arising from use of the website or reliance on its content.</p>
      </section>
      <section>
        <h2>Governing law</h2>
        <p>These terms are governed by the laws of British Columbia and the federal laws of Canada applicable there.</p>
      </section>
    </LegalPage>
  );
}
