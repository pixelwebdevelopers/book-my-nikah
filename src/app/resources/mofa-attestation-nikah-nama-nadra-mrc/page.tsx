import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Globe,
  Stamp,
} from "lucide-react";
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
  title: "MoFA & Embassy Attestation Guide (Pakistan)",
  description:
    "Complete step-by-step guide to Ministry of Foreign Affairs (MoFA) and foreign embassy attestation for your Pakistani Urdu Nikah Nama, English translation, and NADRA MRC.",
  path: "/resources/mofa-attestation-nikah-nama-nadra-mrc",
  type: "article",
  keywords: [
    "MoFA attestation marriage certificate Pakistan",
    "NADRA MRC MoFA attestation",
    "Nikah Nama English translation attestation",
    "Embassy attestation spouse visa Pakistan",
    "Apostille Pakistan marriage certificate",
  ],
});

const MOFA_STEPS = [
  {
    step: "01",
    name: "Verify Original Urdu Nikah Nama & NADRA MRC",
    text: "Confirm that your Urdu Nikah Nama is stamped by the licensed Nikah Registrar and your computerized NADRA MRC is issued by the Union Council / Cantonment Board with matching spellings.",
  },
  {
    step: "02",
    name: "Prepare Certified English Translation",
    text: "If your Nikah Nama is in Urdu, have an official English translation prepared and notarized (typically required alongside the original Urdu Nikah Nama).",
  },
  {
    step: "03",
    name: "Get MoFA Attestation (Islamabad, Lahore, or Karachi)",
    text: "Submit your original NADRA MRC, Urdu Nikah Nama, and translation at the Ministry of Foreign Affairs (MoFA) counter or authorized courier service (TCS/Gerry's).",
  },
  {
    step: "04",
    name: "Proceed to Target Embassy / Apostille",
    text: "Once MoFA stamps the documents, submit them to the relevant foreign embassy (e.g., UAE, Saudi Arabia, Schengen) or follow the Apostille route for Hague Convention countries.",
  },
];

const COUNTRY_MATRIX = [
  {
    destination: "UK, USA & Canada",
    docs: "Computerized NADRA MRC + Certified English Translation of Urdu Nikah Nama",
    notes:
      "Embassies/immigration portals prioritize the bilingual NADRA MRC and clean Nikah Nama translation; MoFA attestation strengthens verification.",
  },
  {
    destination: "UAE, Saudi Arabia & Qatar",
    docs: "NADRA MRC + Urdu Nikah Nama + English Translation + MoFA + Embassy Stamp",
    notes:
      "GCC countries strictly require MoFA attestation in Pakistan followed by their respective Embassy/Consulate stamp for family residence visas.",
  },
  {
    destination: "Germany, Italy & Schengen States",
    docs: "NADRA MRC + Urdu Nikah Nama + MoFA / Apostille + Legalization",
    notes:
      "Several European embassies also conduct local document verification or require Apostille/legalization depending on the country.",
  },
];

const MOFA_FAQS = [
  {
    question: "Where are MoFA attestation offices located in Pakistan?",
    answer:
      "The Ministry of Foreign Affairs (MoFA) operates its main headquarters in Islamabad and regional Liaison Offices in Lahore, Karachi, Peshawar, Quetta, and Gujrat. Authorized courier services also facilitate submissions.",
  },
  {
    question: "Does MoFA attest the Urdu Nikah Nama without the NADRA MRC?",
    answer:
      "MoFA generally requires the computerized NADRA Marriage Registration Certificate (MRC) alongside the original Urdu Nikah Nama (and notarized English translation) to verify Union Council registration.",
  },
  {
    question: "How long does MoFA marriage certificate attestation take?",
    answer:
      "Walk-in MoFA counter attestation is often completed the same day or next working day, while courier-submitted applications typically take 3 to 5 working days.",
  },
  {
    question: "Should I laminate my NADRA MRC or Urdu Nikah Nama before MoFA?",
    answer:
      "No. Never laminate your original NADRA MRC or Urdu Nikah Nama—MoFA and foreign embassies cannot affix official stamps or stickers onto laminated plastic.",
  },
  {
    question: "Does Pakistan issue an Apostille for marriage certificates?",
    answer:
      "Yes. Pakistan is a member of the Hague Apostille Convention, and MoFA issues Apostille certification for countries that accept Apostille instead of traditional embassy legalization.",
  },
  {
    question: "Can a family member submit documents to MoFA on my behalf?",
    answer:
      "Yes. Blood relatives or authorized courier services (such as TCS or Gerry's) can submit original marriage certificates for MoFA attestation with proper CNIC and authorization.",
  },
];

export default function MofaAttestationGuidePage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Resources", path: "/resources" },
      {
        name: "MoFA & Embassy Attestation Guide",
        path: "/resources/mofa-attestation-nikah-nama-nadra-mrc",
      },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline:
        "MoFA & Embassy Attestation Guide for Nikah Nama & NADRA MRC",
      description:
        "Step-by-step guide to attesting your Pakistani Nikah Nama, English translation, and NADRA MRC at MoFA and foreign embassies.",
      author: { "@type": "Organization", name: siteConfig.name },
      publisher: { "@type": "Organization", name: siteConfig.name },
      mainEntityOfPage: `${siteConfig.url}/resources/mofa-attestation-nikah-nama-nadra-mrc`,
    },
    buildHowToSchema({
      name: "How to Get MoFA Attestation for a Marriage Certificate in Pakistan",
      description:
        "Four steps to attest your Pakistani NADRA MRC and Nikah Nama for spouse visas.",
      steps: MOFA_STEPS.map((s) => ({ name: s.name, text: s.text })),
    }),
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: MOFA_FAQS.map((f) => ({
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
            { label: "MoFA & Embassy Attestation" },
          ]}
          badge="Spouse Visa & Overseas Guide"
          title="MoFA & Embassy Attestation for Nikah Nama & NADRA MRC"
          description="Prepare your Pakistani marriage documents for UK, UAE, Saudi, US, Canadian, or European spouse visas—from certified English translation to MoFA and embassy stamps."
          imageSrc="/images/resources/mofa-attestation-guide.webp"
          imageAlt="Pakistani passport and attested marriage certificate folder"
          primaryCta={{ label: "Attestation Steps", href: "#mofa-steps" }}
          secondaryCta={{ label: "Online Nikah Service", href: "/online-nikah" }}
        />

        <AeoSummaryTable
          headingId="mofa-summary"
          eyebrow="Quick Reference"
          title="What Documents Are Attested by MoFA for Marriage?"
          directAnswer="For foreign spouse visas, the Ministry of Foreign Affairs (MoFA) in Pakistan attests your computerized NADRA Marriage Registration Certificate (MRC), original Urdu Nikah Nama, and its notarized English translation. Ensure all CNIC and passport spellings match before visiting MoFA offices in Islamabad, Lahore, or Karachi."
          rows={[
            { label: "Primary Documents", value: "NADRA MRC + Original Urdu Nikah Nama + English Translation" },
            { label: "MoFA Offices", value: "Islamabad (HQ), Lahore, Karachi, Peshawar, Quetta" },
            { label: "Typical Turnaround", value: "Same-day (counter) or 3–5 working days (courier)" },
            { label: "Next Step for GCC / EU", value: "Target Country Embassy / Consulate or Apostille" },
          ]}
          regulationNote={{
            lawName: "Visa Prevention Tip",
            title: "Avoid Translation Mismatches",
            details: [
              "Every letter of the bride, groom, and fathers' names on the English translation must match the passport—not just phonetic spelling.",
              "Never laminate your original NADRA MRC or Urdu Nikah Nama; MoFA and embassies cannot stamp laminated sheets.",
            ],
          }}
        />

        {/* 4 Steps */}
        <section id="mofa-steps" className="py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              4-Step MoFA &amp; Embassy Attestation Sequence
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {MOFA_STEPS.map((item) => (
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

        {/* Country Requirements Matrix */}
        <section className="border-y border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2.5">
              <Globe className="h-5 w-5 text-brand-primary" />
              <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
                Attestation Requirements by Destination Country
              </h2>
            </div>

            <div className="mt-8 overflow-x-auto rounded-2xl border border-brand-border bg-brand-bg shadow-xs">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead className="bg-brand-surface-warm">
                  <tr>
                    <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-brand-ink">
                      Destination Region
                    </th>
                    <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-brand-ink">
                      Required Marriage Documents
                    </th>
                    <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-brand-ink">
                      Important Visa Notes
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {COUNTRY_MATRIX.map((row) => (
                    <tr key={row.destination}>
                      <td className="px-5 py-4 font-semibold text-brand-primary">
                        {row.destination}
                      </td>
                      <td className="px-5 py-4 font-medium text-brand-ink">
                        {row.docs}
                      </td>
                      <td className="px-5 py-4 text-brand-ink-secondary">
                        {row.notes}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Related Links */}
        <section className="py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <Link
                href="/resources/nadra-mrc-registration-process"
                className="flex items-center justify-between rounded-xl border border-brand-border bg-brand-surface p-4 text-sm font-semibold text-brand-ink hover:border-brand-accent"
              >
                <span>NADRA MRC Registration Guide</span>
                <ArrowRight className="h-4 w-4 text-brand-primary" />
              </Link>
              <Link
                href="/resources/nikah-nama-columns-13-to-19-guide"
                className="flex items-center justify-between rounded-xl border border-brand-border bg-brand-surface p-4 text-sm font-semibold text-brand-ink hover:border-brand-accent"
              >
                <span>Nikah Nama Columns 13–19 Guide</span>
                <ArrowRight className="h-4 w-4 text-brand-primary" />
              </Link>
              <Link
                href="/online-nikah"
                className="flex items-center justify-between rounded-xl border border-brand-border bg-brand-surface p-4 text-sm font-semibold text-brand-ink hover:border-brand-accent"
              >
                <span>Book an Online Nikah</span>
                <ArrowRight className="h-4 w-4 text-brand-primary" />
              </Link>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-brand-ink-secondary">
              <span className="font-semibold text-brand-ink">MoFA city guides:</span>
              <Link
                href="/traditional-nikah/islamabad"
                className="rounded-full border border-brand-border bg-brand-surface px-3 py-1 font-medium text-brand-primary hover:border-brand-accent"
              >
                Nikah Khawan in Islamabad (MoFA HQ)
              </Link>
              <Link
                href="/traditional-nikah/lahore"
                className="rounded-full border border-brand-border bg-brand-surface px-3 py-1 font-medium text-brand-primary hover:border-brand-accent"
              >
                Nikah Khawan in Lahore
              </Link>
              <Link
                href="/traditional-nikah/karachi"
                className="rounded-full border border-brand-border bg-brand-surface px-3 py-1 font-medium text-brand-primary hover:border-brand-accent"
              >
                Nikah Khawan in Karachi
              </Link>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="border-t border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              MoFA Attestation FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={MOFA_FAQS} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
