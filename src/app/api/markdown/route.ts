import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { siteConfig } from "@/config/site";

export async function GET(request: NextRequest) {
  const pathParam = request.nextUrl.searchParams.get("path") || "/";

  const markdown = `# ${siteConfig.name} — Registered Nikah Khawan & Nikah Registration Services in Pakistan

> ${siteConfig.description}

- **Website**: ${siteConfig.url}
- **Requested Path**: ${pathParam}
- **Phone / WhatsApp**: ${siteConfig.supportWhatsapp}
- **Support Email**: ${siteConfig.contactEmail}

## Core Services
- **Traditional Nikah** (${siteConfig.url}/traditional-nikah): In-person Nikah ceremonies at homes, masjids, and wedding marquees with licensed Nikah Registrars and official 4-part Urdu Nikah Nama.
- **Online Nikah** (${siteConfig.url}/online-nikah): Shariah-compliant remote video Nikah via Google Meet, Zoom, or WhatsApp Video with Wakeel (proxy) authorization and Union Council registration.
- **Court Marriage** (${siteConfig.url}/court-marriage): Same-day, private legal marriage registration with Family Law Advocates and licensed Registrars under MFLO 1961.

## Cities Covered
- [Lahore](${siteConfig.url}/lahore) — [Traditional Nikah](${siteConfig.url}/traditional-nikah/lahore) · [Court Marriage](${siteConfig.url}/court-marriage/lahore)
- [Karachi](${siteConfig.url}/karachi) — [Traditional Nikah](${siteConfig.url}/traditional-nikah/karachi) · [Court Marriage](${siteConfig.url}/court-marriage/karachi)
- [Islamabad](${siteConfig.url}/islamabad) — [Traditional Nikah](${siteConfig.url}/traditional-nikah/islamabad) · [Court Marriage](${siteConfig.url}/court-marriage/islamabad)
- [Rawalpindi](${siteConfig.url}/rawalpindi) — [Traditional Nikah](${siteConfig.url}/traditional-nikah/rawalpindi) · [Court Marriage](${siteConfig.url}/court-marriage/rawalpindi)
- [Faisalabad](${siteConfig.url}/faisalabad) — [Traditional Nikah](${siteConfig.url}/traditional-nikah/faisalabad) · [Court Marriage](${siteConfig.url}/court-marriage/faisalabad)
- [Multan](${siteConfig.url}/multan) — [Traditional Nikah](${siteConfig.url}/traditional-nikah/multan) · [Court Marriage](${siteConfig.url}/court-marriage/multan)

## Overseas Online Nikah Guides
- [UK](${siteConfig.url}/online-nikah/uk) · [UAE](${siteConfig.url}/online-nikah/uae) · [Saudi Arabia](${siteConfig.url}/online-nikah/saudi-arabia) · [USA](${siteConfig.url}/online-nikah/usa) · [Canada](${siteConfig.url}/online-nikah/canada)

## Legal & Documentation Guides
- [Nikah Nama Columns 13–19 Guide](${siteConfig.url}/resources/nikah-nama-columns-13-to-19-guide)
- [NADRA Marriage Registration Certificate (MRC) Guide](${siteConfig.url}/resources/nadra-mrc-registration-process)
- [MoFA & Embassy Attestation Guide](${siteConfig.url}/resources/mofa-attestation-nikah-nama-nadra-mrc)
- [Haq Mehr in Islam & Pakistani Law](${siteConfig.url}/resources/haq-mehr-types-and-legal-rights-pakistan)
- [Court Marriage Fees & Free-Will Affidavit](${siteConfig.url}/resources/court-marriage-fees-and-affidavit-pakistan)
- [Wakalat Nama for Online Nikah](${siteConfig.url}/resources/wakalat-nama-online-nikah-pakistan)
- [Traditional vs. Court vs. Online Nikah](${siteConfig.url}/resources/traditional-nikah-vs-court-marriage-vs-online-nikah)
- [Foreign National Marrying in Pakistan](${siteConfig.url}/resources/foreign-national-marrying-in-pakistan-guide)
- [Second Marriage Permission (MFLO Section 6)](${siteConfig.url}/resources/second-marriage-permission-pakistan-mflo)
- [Verify a Nikah Khawan License](${siteConfig.url}/resources/verify-nikah-khwan-union-council-license)

## Full AI Index
See ${siteConfig.url}/llms.txt and ${siteConfig.url}/sitemap.xml.
`;

  return new NextResponse(markdown, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
