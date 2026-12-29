import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { LegalPageLayout } from "@/components/layout/LegalPageLayout";

export const metadata: Metadata = constructMetadata({
  title: "Cookie Policy",
  description:
    "How BookMyNikah uses essential cookies and analytics technologies.",
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  return (
    <LegalPageLayout title="Cookie Policy" lastUpdated="December 2026">
      <p>
        This Cookie Policy explains how {siteConfig.name} uses cookies and
        similar browser storage technologies when you visit our website.
      </p>

      <h2>1. Essential Cookies &amp; Session Storage</h2>
      <ul>
        <li>
          <strong>Session Identifiers:</strong> Public pages use a lightweight
          temporary session identifier in browser storage to measure unique
          visits without personally identifying you.
        </li>
        <li>
          <strong>Administrative Authentication:</strong> Our admin console uses
          a secure, HTTP-only session cookie strictly for authenticated
          administrators.
        </li>
      </ul>

      <h2>2. Analytics Cookies</h2>
      <p>
        When Google Analytics 4 is enabled, analytics cookies help us understand
        how visitors discover and navigate city and service pages so we can
        improve the platform.
      </p>

      <h2>3. Managing Cookies</h2>
      <p>
        You can clear or disable cookies anytime through your browser settings.
        Disabling cookies will not prevent you from browsing public Nikah Khawan
        listings.
      </p>
    </LegalPageLayout>
  );
}
