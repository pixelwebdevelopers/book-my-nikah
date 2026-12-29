import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { LegalPageLayout } from "@/components/layout/LegalPageLayout";

export const metadata: Metadata = constructMetadata({
  title: "Legal Disclaimer",
  description:
    "Important legal disclaimer regarding Nikah Khawan listings, Shariah guidance, and court marriage services on BookMyNikah.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <LegalPageLayout title="Legal Disclaimer" lastUpdated="December 2026">
      <p>
        The information provided on {siteConfig.name} is for general
        informational and directory purposes only.
      </p>

      <h2>1. Independent Service Providers</h2>
      <p>
        Nikah Khawans and Nikah Registrars listed on {siteConfig.name} are
        independent professionals. {siteConfig.name} is not a law firm, court,
        or government Union Council office, and does not directly perform Nikah
        ceremonies or issue government marriage certificates.
      </p>

      <h2>2. Legal &amp; Shariah Advice</h2>
      <p>
        Guides, FAQs, and checklists published on this website are intended to
        help families prepare for Traditional Nikah, Online Nikah, and Court
        Marriage in Pakistan. They do not constitute formal legal counsel. For
        specific legal matters, please consult a qualified family law advocate
        or your local Union Council.
      </p>

      <h2>3. Limitation of Liability</h2>
      <p>
        While we strive to keep profile information accurate and up to date,{" "}
        {siteConfig.name} makes no warranties regarding availability, pricing, or
        outcomes of services arranged directly between users and listed
        professionals.
      </p>
    </LegalPageLayout>
  );
}
