import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/legal";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy" } };

export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy" updated="December 2026">
      <section>
        <h2>Overview</h2>
        <p>{site.legalName} (“PrimeCore”, “we”) respects your privacy. This policy explains how we collect, use and protect personal information in connection with this website, consistent with British Columbia’s Personal Information Protection Act (PIPA) and, where applicable, Canada’s PIPEDA.</p>
      </section>
      <section>
        <h2>Information we collect</h2>
        <ul>
          <li>Information you submit through our quote request form: business name, facility address, industry, facility size, service requirements, and your name, email address and phone number.</li>
          <li>Information you provide when you call us.</li>
          <li>Basic technical information automatically sent by your browser (such as IP address and browser type), used for security and to operate the site.</li>
        </ul>
      </section>
      <section>
        <h2>How we use it</h2>
        <ul>
          <li>To respond to your enquiry, prepare an assessment or proposal, and provide our services.</li>
          <li>To communicate with you about your enquiry or contract.</li>
          <li>To protect the website against misuse.</li>
        </ul>
        <p>We do not sell your personal information.</p>
      </section>
      <section>
        <h2>Service providers</h2>
        <p>We may use trusted third-party providers (for example, website hosting, email delivery or customer-management tools) to process enquiries on our behalf. These providers may store information outside British Columbia or Canada, and are permitted to use it only to provide services to us.</p>
      </section>
      <section>
        <h2>Retention and security</h2>
        <p>We keep personal information only as long as needed for the purposes above or as required by law, and use reasonable safeguards to protect it.</p>
      </section>
      <section>
        <h2>Your choices</h2>
        <p>You may request access to, or correction of, personal information we hold about you, or withdraw consent to further communications, by calling us at <a className="underline" href={site.phone.href}>{site.phone.display}</a>.</p>
      </section>
    </LegalPage>
  );
}
