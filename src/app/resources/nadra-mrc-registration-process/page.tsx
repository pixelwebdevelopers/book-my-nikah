import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileCheck2, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  buildBreadcrumbSchema,
  buildHowToSchema,
  constructMetadata,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHero } from "@/components/layout/PageHero";
import { AeoSummaryTable } from "@/components/services/AeoSummaryTable";
import { FaqAccordion } from "@/components/home/FaqAccordion";

export const metadata: Metadata = constructMetadata({
  title: "NADRA Marriage Certificate (MRC) Guide",
  description:
    "Learn how to get your computerized NADRA Marriage Registration Certificate (MRC) in Pakistan via your Union Council or Cantonment Board, including documents, timeline, and error corrections.",
  path: "/resources/nadra-mrc-registration-process",
  type: "article",
  keywords: [
    "NADRA Marriage Registration Certificate",
    "NADRA MRC Pakistan process",
    "How to get NADRA marriage certificate",
    "Union Council marriage certificate Pakistan",
    "NADRA MRC correction process",
  ],
});

const MRC_STEPS = [
  {
    step: "01",
    name: "Obtain Signed Urdu Nikah Nama",
    text: "Complete your Nikah with a licensed Nikah Khawan and collect Copy 2 (Bride) and Copy 3 (Groom) along with Copy 4 for the Union Council.",
  },
  {
    step: "02",
    name: "Submit to Local Union Council or Cantt Board",
    text: "Visit the Union Council or Cantonment Board office where the marriage was registered with original CNICs and the Nikah Registrar's entry receipt.",
  },
  {
    step: "03",
    name: "Verify Bilingual Data Entry",
    text: "The UC Secretary enters both English and Urdu details into the NADRA Civil Registration Management System (CRMS). Review spelling carefully before printing.",
  },
  {
    step: "04",
    name: "Collect Computerized NADRA MRC",
    text: "Once approved and signed by the UC Secretary/Chairman, collect your QR-coded computerized NADRA Marriage Registration Certificate.",
  },
];

const JURISDICTION_TABLE = [
  {
    city: "Lahore",
    cityAuthority: "Metropolitan Corporation Lahore (MCL) Union Councils",
    canttAuthority: "Lahore Cantonment Board (LCB) / Walton CB",
  },
  {
    city: "Karachi",
    cityAuthority: "Karachi Town Municipal Corporations (TMCs)",
    canttAuthority: "Clifton Cantonment Board (CBC) / Malir CB",
  },
  {
    city: "Islamabad",
    cityAuthority: "Islamabad Capital Territory (ICT) Union Councils / CDA",
    canttAuthority: "ICT Rural & Urban Union Councils",
  },
  {
    city: "Rawalpindi",
    cityAuthority: "Municipal Corporation Rawalpindi (MCR) Union Councils",
    canttAuthority: "Rawalpindi CB (RCB) / Chaklala CB (CCB)",
  },
  {
    city: "Faisalabad",
    cityAuthority: "Municipal Corporation Faisalabad (MCF) Union Councils",
    canttAuthority: "Respective District / Municipal Wards",
  },
  {
    city: "Multan",
    cityAuthority: "Metropolitan Corporation Multan (MCM) Union Councils",
    canttAuthority: "Multan Cantonment Board (MCB)",
  },
];

const MRC_FAQS = [
  {
    question: "Can I apply for a NADRA MRC directly at a NADRA Mega Center?",
    answer:
      "No. The computerized NADRA Marriage Registration Certificate (MRC) is issued by your local Union Council or Cantonment Board through the NADRA CRMS system—not directly over the counter at regular NADRA CNIC centers.",
  },
  {
    question: "How many days does it take to get the NADRA MRC?",
    answer:
      "Standard processing typically takes 3 to 7 working days once the Nikah Nama is entered in the Union Council register, though urgent same-day or next-day issuance may be available depending on the ward.",
  },
  {
    question: "What if my name or passport spelling is wrong on the NADRA MRC?",
    answer:
      "You must apply for rectification at the issuing Union Council with original CNIC/passport proof. If the mistake also exists on the Urdu Nikah Nama, an official correction or Family Court declaration may be required.",
  },
  {
    question: "Do I need a NADRA MRC for a spouse visa?",
    answer:
      "Yes. Foreign embassies (UK, USA, Canada, UAE, Saudi Arabia, Schengen) require the computerized bilingual NADRA MRC alongside the attested Urdu Nikah Nama.",
  },
  {
    question: "Can someone else apply for or collect the NADRA MRC on our behalf?",
    answer:
      "Yes. In most Union Councils and Cantonment Boards, a parent, sibling, or authorized Wakeel can submit the signed Nikah Nama and CNIC copies and collect the NADRA MRC with an authorization letter.",
  },
  {
    question: "How do I verify if a NADRA Marriage Certificate is genuine?",
    answer:
      "Genuine computerized NADRA MRCs carry a printed Union Council / Cantonment Board reference number, QR code, and official Secretary/Chairman stamp that can be verified through the issuing Union Council.",
  },
];

export default function NadraMrcGuidePage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Resources", path: "/resources" },
      {
        name: "NADRA MRC Registration Guide",
        path: "/resources/nadra-mrc-registration-process",
      },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline:
        "NADRA Marriage Registration Certificate (MRC) Guide — Process & Documents",
      description:
        "Step-by-step guide to obtaining a computerized NADRA Marriage Registration Certificate (MRC) from Pakistani Union Councils and Cantonment Boards.",
      author: { "@type": "Organization", name: siteConfig.name },
      publisher: { "@type": "Organization", name: siteConfig.name },
      mainEntityOfPage: `${siteConfig.url}/resources/nadra-mrc-registration-process`,
    },
    buildHowToSchema({
      name: "How to Get a NADRA Marriage Registration Certificate (MRC) in Pakistan",
      description:
        "Four official steps to convert your Urdu Nikah Nama into a computerized NADRA MRC.",
      steps: MRC_STEPS.map((s) => ({ name: s.name, text: s.text })),
    }),
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: MRC_FAQS.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-brand-bg text-brand-ink">
      <JsonLd data={schemas} />
      <SiteHeader />

      <main className="flex-1">
        <PageHero
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Resources", href: "/resources" },
            { label: "NADRA MRC Guide" },
          ]}
          badge="Official Documentation Guide"
          title="NADRA Marriage Registration Certificate (MRC) Guide"
          description="Everything you need to know to convert your signed Urdu Nikah Nama into a computerized, bilingual NADRA MRC across Pakistan's Union Councils and Cantonment Boards."
          imageSrc="/images/resources/nadra-mrc-guide.webp"
          imageAlt="Official Pakistani marriage certificate folders and registrar stamp"
          primaryCta={{ label: "Step-by-Step Process", href: "#steps" }}
          secondaryCta={{ label: "MoFA Attestation Guide", href: "/resources/mofa-attestation-nikah-nama-nadra-mrc" }}
        />

        <AeoSummaryTable
          headingId="mrc-summary"
          eyebrow="Quick Answer"
          title="How to Get a NADRA Marriage Certificate in Pakistan"
          directAnswer="A NADRA Marriage Registration Certificate (MRC) is issued by the local Union Council or Cantonment Board where your Nikah was registered—not directly by NADRA offices. Submit your signed Urdu Nikah Nama along with CNIC copies of the couple, parents, and witnesses to receive the bilingual computerized certificate."
          rows={[
            { label: "Issuing Office", value: "Local Union Council / Cantonment Board (via NADRA CRMS)" },
            { label: "Typical Timeline", value: "3 to 7 working days after register entry" },
            { label: "Languages Printed", value: "Bilingual (English & Urdu) with QR verification" },
            { label: "Required Base Document", value: "Signed & stamped 4-part Urdu Nikah Nama" },
            { label: "Visa / CNIC Use", value: "Mandatory for NADRA marital status update & embassies" },
          ]}
          regulationNote={{
            lawName: "Crucial Distinction",
            title: "Union Council vs. NADRA Center",
            details: [
              "Always apply at the exact Union Council or Cantonment Board that holds your Nikah Registrar's bound register.",
              "Once issued, you can use the MRC at any NADRA center to update 'Husband Name' on the wife's CNIC/NICOP.",
            ],
          }}
        />

        {/* 4-Step Timeline */}
        <section id="steps" className="py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              4 Steps to Obtain Your Computerized NADRA MRC
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {MRC_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-primary text-xs font-bold text-brand-ink-on-dark">
                    {item.step}
                  </span>
                  <h3 className="mt-4 font-serif text-lg font-bold text-brand-ink">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-ink-secondary">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* City Jurisdiction Table */}
        <section className="border-y border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Where to Apply by City (Union Council vs. Cantonment)
            </h2>
            <div className="mt-8 overflow-x-auto rounded-2xl border border-brand-border bg-brand-bg shadow-xs">
              <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                <thead className="bg-brand-surface-warm">
                  <tr>
                    <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-brand-ink">
                      City
                    </th>
                    <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-brand-ink">
                      City / Municipal Authority
                    </th>
                    <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-brand-ink">
                      Cantonment Authority
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {JURISDICTION_TABLE.map((row) => (
                    <tr key={row.city}>
                      <td className="px-5 py-4 font-semibold text-brand-primary">
                        <Link
                          href={`/traditional-nikah/${row.city.toLowerCase()}`}
                          className="inline-flex items-center gap-1.5 hover:text-brand-accent-ink hover:underline"
                        >
                          <MapPin className="h-3.5 w-3.5 text-brand-accent-ink" />
                          {row.city}
                        </Link>
                      </td>
                      <td className="px-5 py-4 text-brand-ink-secondary">
                        {row.cityAuthority}
                      </td>
                      <td className="px-5 py-4 text-brand-ink-secondary">
                        {row.canttAuthority}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Checklist & Cross-Links */}
        <section className="py-14 sm:py-16">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="rounded-2xl border border-brand-border bg-brand-surface-warm p-6 sm:p-8 lg:col-span-7">
              <div className="flex items-center gap-2.5">
                <FileCheck2 className="h-5 w-5 text-brand-primary" />
                <h2 className="font-serif text-xl font-bold text-brand-ink">
                  Documents Required for NADRA MRC
                </h2>
              </div>
              <ul className="mt-5 space-y-3 text-sm text-brand-ink-secondary">
                {[
                  "Original & copy of signed Urdu Nikah Nama.",
                  "CNIC / NICOP / Passport copies of both bride and groom.",
                  "CNIC copies of fathers of both bride and groom.",
                  "CNIC copies of the two adult Nikah witnesses.",
                  "Official Divorce or Death Certificate if either partner was previously married.",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-brand-border bg-brand-surface p-6 sm:p-8 lg:col-span-5">
              <div>
                <h2 className="font-serif text-xl font-bold text-brand-ink">
                  Related Legal Guides
                </h2>
                <div className="mt-5 flex flex-col gap-3">
                  <Link
                    href="/resources/nikah-nama-columns-13-to-19-guide"
                    className="flex items-center justify-between rounded-xl border border-brand-border bg-brand-bg px-4 py-3 text-sm font-semibold text-brand-ink hover:border-brand-accent"
                  >
                    <span>Nikah Nama Columns 13–19 Guide</span>
                    <ArrowRight className="h-4 w-4 text-brand-primary" />
                  </Link>
                  <Link
                    href="/resources/mofa-attestation-nikah-nama-nadra-mrc"
                    className="flex items-center justify-between rounded-xl border border-brand-border bg-brand-bg px-4 py-3 text-sm font-semibold text-brand-ink hover:border-brand-accent"
                  >
                    <span>MoFA &amp; Embassy Attestation</span>
                    <ArrowRight className="h-4 w-4 text-brand-primary" />
                  </Link>
                  <Link
                    href="/online-nikah"
                    className="flex items-center justify-between rounded-xl border border-brand-border bg-brand-bg px-4 py-3 text-sm font-semibold text-brand-ink hover:border-brand-accent"
                  >
                    <span>Online Nikah for Overseas Visas</span>
                    <ArrowRight className="h-4 w-4 text-brand-primary" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="border-t border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              NADRA MRC FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={MRC_FAQS} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
