import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { LegalPageLayout } from "@/components/layout/LegalPageLayout";

export const metadata: Metadata = constructMetadata({
  title: "Terms & Conditions",
  description:
    "Read the Terms and Conditions governing the use of BookMyNikah for finding and booking Nikah Khawans across Pakistan.",
  path: "/terms-and-conditions",
});

export default function TermsAndConditionsPage() {
  return (
    <LegalPageLayout title="Terms & Conditions" lastUpdated="December 2026">
      <p>
        Welcome to {siteConfig.name}. By accessing or using our website, you
        agree to comply with and be bound by these Terms &amp; Conditions.
      </p>

      <h2>1. Platform Role</h2>
      <p>
        {siteConfig.name} operates as an online directory and marketplace
        connecting couples and families with independent Nikah Khawans and
        licensed Nikah Registrars for Traditional Nikah, Online Nikah, and Court
        Marriage services across Pakistan.
      </p>

      <h2>2. Verification &amp; Accuracy</h2>
      <p>
        We review identity and registration documents submitted by Nikah Khawans
        before granting a Verified badge. However, couples are encouraged to
        confirm ceremony details, fees, schedules, and legal documentation
        directly with their chosen Nikah Khawan prior to the ceremony.
      </p>

      <h2>3. User Responsibilities</h2>
      <ul>
        <li>
          Provide accurate details when communicating with a Nikah Khawan for
          ceremony scheduling and Nikah Nama preparation.
        </li>
        <li>
          Ensure all Shariah and legal requirements (including valid CNICs,
          witnesses, and consent) are fulfilled for Traditional, Online, or
          Court Marriage ceremonies.
        </li>
        <li>
          Do not misuse contact buttons, scrape listings, or attempt automated
          access to the platform.
        </li>
      </ul>

      <h2>4. Fees &amp; Agreements</h2>
      <p>
        Service fees, travel arrangements, and ceremony packages are agreed
        directly between the couple/family and the selected Nikah Khawan unless
        explicitly stated otherwise.
      </p>

      <h2>5. Changes to Terms</h2>
      <p>
        We may update these Terms &amp; Conditions from time to time. Continued
        use of {siteConfig.name} after updates constitutes acceptance of the
        revised terms. For inquiries, contact{" "}
        <a
          href={`mailto:${siteConfig.contactEmail}`}
          className="font-medium text-brand-accent-ink underline"
        >
          {siteConfig.contactEmail}
        </a>
        .
      </p>
    </LegalPageLayout>
  );
}
