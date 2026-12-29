import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { LegalPageLayout } from "@/components/layout/LegalPageLayout";

export const metadata: Metadata = constructMetadata({
  title: "Privacy Policy",
  description:
    "Learn how BookMyNikah collects, uses, and protects visitor, inquiry, and Nikah Khawan verification information.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout title="Privacy Policy" lastUpdated="December 2026">
      <p>
        At {siteConfig.name}, we respect your privacy and are committed to
        protecting the personal information shared on our platform. This Privacy
        Policy explains what data we collect, how we use it, and your rights.
      </p>

      <h2>1. Information We Collect</h2>
      <ul>
        <li>
          <strong>Usage &amp; Visit Data:</strong> When you browse{" "}
          {siteConfig.name}, we record basic page view metrics (visited path,
          referrer, browser user agent, and a temporary session identifier) to
          improve platform performance and city coverage.
        </li>
        <li>
          <strong>Tracked Contact Actions:</strong> When you click the{" "}
          <em>Call</em> or <em>WhatsApp</em> button for a Nikah Khawan, we log
          the click channel, timestamp, and a one-way cryptographic hash of your
          IP address to prevent duplicate counts and measure platform inquiries.
        </li>
        <li>
          <strong>Nikah Khawan Verification Records:</strong> Registered Nikah
          Khawans provide their name, contact numbers, city/area, qualifications,
          and verification documents (such as CNIC and Union Council registrar
          licenses), which are stored securely and restricted to authorized
          administrators.
        </li>
      </ul>

      <h2>2. How We Use Information</h2>
      <p>
        We use collected information to connect couples with verified Nikah
        Khawans, maintain service quality, prevent spam or automated abuse, and
        measure aggregate platform analytics. We do not sell your personal
        information to third parties.
      </p>

      <h2>3. Analytics &amp; Third-Party Services</h2>
      <p>
        We may use Google Analytics 4 alongside first-party analytics to
        understand aggregate traffic patterns. When you click a WhatsApp or
        phone link, you are directed to your device&apos;s phone dialer or
        WhatsApp application, which are governed by their own privacy policies.
      </p>

      <h2>4. Data Security &amp; Retention</h2>
      <p>
        Verification documents and administrative records are protected behind
        authenticated access controls. We retain inquiry logs and analytics only
        as long as necessary for operational reporting and legal compliance.
      </p>

      <h2>5. Contact Us</h2>
      <p>
        If you have questions about this Privacy Policy or wish to request
        updates or deletion of your listing data, please contact us at{" "}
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
