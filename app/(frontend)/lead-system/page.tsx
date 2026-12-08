import type { Metadata } from "next";
import { ContactSection } from "@/components/contact";
import {
  LeadSystemSections,
  faqs as leadSystemFaqs,
} from "@/components/lead-system";
import { AUDIT_FEE, formatUsd } from "@/lib/pricing";
import { PageShell } from "@/components/page-shell";
import { JsonLd } from "@/components/json-ld";
import { faqPageJsonLd, providerJsonLd } from "@/lib/json-ld";

const leadSystemJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Lead Attribution Dashboard",
      provider: providerJsonLd(),
      serviceType: "Lead attribution and revenue reporting",
      description:
        "A custom lead attribution dashboard for home services companies, built on their existing CRM, ad accounts and analytics and powered by a proprietary attribution model. No software to switch. It follows every lead from its source to the booked job and the sale, and reports real lead counts, cost per booked job, revenue and return by source, and vendor performance verified against the CRM, with combined and per-location views for businesses with several locations, brands or companies. Setup, conversion sync, and daily tracking checks are included.",
      audience: {
        "@type": "BusinessAudience",
        audienceType: "Home services companies",
      },
      areaServed: { "@type": "Country", name: "United States" },
    },
    faqPageJsonLd(leadSystemFaqs),
  ],
};

export const metadata: Metadata = {
  alternates: { canonical: "/lead-system" },
  title:
    "Lead Attribution Dashboard: Track Leads to Booked Jobs & Revenue | Grand River Labs",
  description:
    "A custom lead attribution dashboard built on your existing CRM, ad accounts and analytics. Real lead counts, cost per booked job, and revenue by source, vendor and location. We handle the complex setup.",
};

export default function LeadSystemPage() {
  return (
    <PageShell>
      <JsonLd data={leadSystemJsonLd} />
      <LeadSystemSections />
      <ContactSection
        variant="cta"
        eyebrow="Book a demo"
        heading="See it with your own numbers."
        copy={`On a free 30-minute demo we'll walk through the dashboard and what it would show for your sources, vendors, and locations, all the way to revenue. Not sure where it's leaking yet? Start with the ${formatUsd(AUDIT_FEE)} lead leak audit.`}
        directLabel="Book a demo"
        messageLabel="What do you want to know?"
        messagePlaceholder="What a lead really costs from Google Ads, whether the SEO agency is earning its retainer, why the agency's lead count doesn't match the CRM. Start wherever you are."
      />
    </PageShell>
  );
}
