import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Globe, Home, Scale } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbSchema, constructMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHero } from "@/components/layout/PageHero";
import { AeoSummaryTable } from "@/components/services/AeoSummaryTable";
import { FaqAccordion } from "@/components/home/FaqAccordion";

export const metadata: Metadata = constructMetadata({
  title: "Traditional vs. Court vs. Online Nikah",
  description:
    "Compare Traditional Nikah, Court Marriage, and Online Nikah in Pakistan across legal validity, venue, witnesses, timeline, privacy, and NADRA MRC registration.",
  path: "/resources/traditional-nikah-vs-court-marriage-vs-online-nikah",
  type: "article",
  keywords: [
    "Traditional Nikah vs Court Marriage Pakistan",
    "Online Nikah vs Traditional Nikah",
    "Types of Nikah in Pakistan",
    "Is Court Marriage and Nikah the same in Pakistan",
  ],
});

const COMPARISON_MATRIX = [
  {
    factor: "Where It Happens",
    traditional: "Home, Masjid, Shadi Hall, or Farmhouse",
    court: "Licensed Nikah Registrar's or Advocate's Chamber",
    online: "Live Video (Google Meet / Zoom) + Registrar in Pakistan",
  },
  {
    factor: "Legal Validity (MFLO 1961)",
    traditional: "100% Valid (4-part Urdu Nikah Nama)",
    court: "100% Valid (4-part Urdu Nikah Nama + Free-Will Affidavit)",
    online: "100% Valid (4-part Urdu Nikah Nama + Wakalat Nama)",
  },
  {
    factor: "NADRA MRC Eligibility",
    traditional: "Yes — via Union Council / Cantonment Board",
    court: "Yes — via Union Council / Cantonment Board",
    online: "Yes — via Union Council / Cantonment Board",
  },
  {
    factor: "Presence of Couple",
    traditional: "Both partners physically present",
    court: "Both partners physically present",
    online: "One or both abroad via Wakeel (proxy)",
  },
  {
    factor: "Witnesses",
    traditional: "2 adult Muslim witnesses at venue",
    court: "2 adult Muslim witnesses at chamber",
    online: "2 adult Muslim witnesses physically with Registrar in Pakistan",
  },
  {
    factor: "Typical Execution Time",
    traditional: "30–60 min ceremony at scheduled event",
    court: "1–2 hours same-day office registration",
    online: "30–45 min live call + prior Wakalat Nama prep",
  },
];

const DECISION_CARDS = [
  {
    icon: Home,
    title: "Choose Traditional Nikah If…",
    href: "/traditional-nikah",
    cta: "Explore Traditional Nikah",
    points: [
      "Both families are celebrating together at a home, masjid, or marquee.",
      "You want an in-person Khutbah-e-Nikah in Urdu, Arabic, or English.",
      "Both bride and groom are physically present in Pakistan.",
    ],
  },
  {
    icon: Scale,
    title: "Choose Court Marriage If…",
    href: "/court-marriage",
    cta: "Explore Court Marriage",
    points: [
      "You want fast, private, same-day legal registration in a professional office.",
      "Both partners are 18+ adults marrying with free consent.",
      "You need an Affidavit of Free Will alongside your Nikah Nama.",
    ],
  },
  {
    icon: Globe,
    title: "Choose Online Nikah If…",
    href: "/online-nikah",
    cta: "Explore Online Nikah",
    points: [
      "One or both partners live abroad (UK, UAE, Saudi, USA, Canada) and cannot travel.",
      "You want to avoid delaying your Shariah Nikah or spouse visa prep.",
      "You can appoint a trusted Wakeel in Pakistan with two physical witnesses.",
    ],
  },
];

const COMPARE_FAQS = [
  {
    question: "Is there any legal difference between a Traditional Nikah and a Court Marriage in Pakistan?",
    answer:
      "No. Both are registered on the exact same Form II Urdu Nikah Nama under Section 5 of MFLO 1961 and produce the exact same computerized NADRA Marriage Registration Certificate (MRC). The difference is only the setting (home/masjid/marquee vs. a private registrar's office) and the inclusion of an Affidavit of Free Will in court marriage.",
  },
  {
    question: "Does an Online Nikah have the same legal weight as an in-person Nikah?",
    answer:
      "Yes, under Islamic Shariah and Pakistani law, provided a valid Wakalat Nama authorizes a Wakeel in Pakistan and two adult Muslim witnesses are physically present with the Nikah Registrar.",
  },
  {
    question: "Which option is fastest for urgent legal registration?",
    answer:
      "Court Marriage is typically the fastest in-person route (1–2 hours same-day in a registrar's chamber) when both partners and two witnesses have their original 18+ CNICs ready.",
  },
  {
    question: "Do all three options require two adult Muslim witnesses?",
    answer:
      "Yes. Traditional Nikah, Court Marriage, and Online Nikah all require two adult, sane Muslim witnesses with valid original CNICs physically present with the Nikah Khawan.",
  },
  {
    question: "Does Court Marriage mention the word 'Court' on the NADRA MRC?",
    answer:
      "No. The computerized NADRA Marriage Registration Certificate (MRC) looks identical regardless of whether your Nikah took place at a home, masjid, marquee, registrar chamber, or online.",
  },
  {
    question: "Can we hold a Traditional rukhsati later after doing a Court or Online Nikah?",
    answer:
      "Yes. Many families complete legal registration early via Court Marriage or Online Nikah for visa or planning reasons and host a traditional reception or walima later.",
  },
];

export default function CompareNikahTypesPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Resources", path: "/resources" },
      {
        name: "Traditional vs. Court Marriage vs. Online Nikah",
        path: "/resources/traditional-nikah-vs-court-marriage-vs-online-nikah",
      },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline:
        "Traditional Nikah vs. Court Marriage vs. Online Nikah in Pakistan",
      description:
        "Side-by-side comparison of Traditional Nikah, Court Marriage, and Online Nikah in Pakistan under MFLO 1961.",
      author: { "@type": "Organization", name: siteConfig.name },
      publisher: { "@type": "Organization", name: siteConfig.name },
      mainEntityOfPage: `${siteConfig.url}/resources/traditional-nikah-vs-court-marriage-vs-online-nikah`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: COMPARE_FAQS.map((f) => ({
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
            { label: "Nikah Comparison Guide" },
          ]}
          badge="Decision & Comparison Guide"
          title="Traditional Nikah vs. Court Marriage vs. Online Nikah"
          description="Compare all three legal Nikah pathways in Pakistan—venue, witnesses, timing, privacy, and NADRA MRC eligibility—so you can choose the right option with confidence."
          imageSrc="/images/service-traditional.webp"
          imageAlt="Traditional Pakistani mosque courtyard representing Nikah options in Pakistan"
          primaryCta={{ label: "Compare Side-by-Side", href: "#matrix" }}
          secondaryCta={{ label: "Browse Nikah Khawans", href: "/nikah-khawans" }}
        />

        <AeoSummaryTable
          headingId="compare-summary"
          eyebrow="Quick Answer"
          title="Are Traditional, Court & Online Nikah Equally Legal in Pakistan?"
          directAnswer="Yes. Traditional Nikah, Court Marriage, and Online Nikah all use the same official Form II Urdu Nikah Nama under Section 5 of the Muslim Family Laws Ordinance (MFLO) 1961 and lead to the exact same computerized NADRA Marriage Registration Certificate (MRC). They differ only in venue, physical presence, and proxy documentation."
          rows={[
            { label: "Governing Statute", value: "Muslim Family Laws Ordinance (MFLO) 1961 (all three)" },
            { label: "Contract Used", value: "25-column Urdu Nikah Nama (Form II)" },
            { label: "NADRA MRC Output", value: "Identical bilingual computerized NADRA MRC" },
            { label: "Key Difference", value: "Venue (Home/Hall vs. Chamber) & Proxy (Wakeel)" },
          ]}
          regulationNote={{
            lawName: "Key Clarification",
            title: "Court Marriage ≠ Civil Court Trial",
            details: [
              "In Pakistan, a Court Marriage is an Islamic Nikah conducted in a licensed Nikah Registrar's chamber—not a secular or courtroom trial.",
              "Both Traditional and Court Marriage require 18+ original CNICs (strictly 18+ in Sindh) and two adult Muslim witnesses.",
            ],
          }}
        />

        {/* Side-by-Side Comparison Matrix */}
        <section id="matrix" className="py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Side-by-Side Comparison Matrix
            </h2>
            <div className="mt-8 overflow-x-auto rounded-2xl border border-brand-border bg-brand-surface shadow-xs">
              <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                <thead className="bg-brand-surface-warm">
                  <tr>
                    <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-brand-ink">
                      Factor
                    </th>
                    <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-brand-primary">
                      Traditional Nikah
                    </th>
                    <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-brand-accent-ink">
                      Court Marriage
                    </th>
                    <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-brand-primary">
                      Online Nikah
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {COMPARISON_MATRIX.map((row) => (
                    <tr key={row.factor}>
                      <td className="px-5 py-4 font-semibold text-brand-ink">
                        {row.factor}
                      </td>
                      <td className="px-5 py-4 text-brand-ink-secondary">
                        {row.traditional}
                      </td>
                      <td className="px-5 py-4 text-brand-ink-secondary">
                        {row.court}
                      </td>
                      <td className="px-5 py-4 text-brand-ink-secondary">
                        {row.online}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Decision Cards */}
        <section className="border-y border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Which Option Fits Your Situation?
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {DECISION_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="flex flex-col justify-between rounded-2xl border border-brand-border bg-brand-bg p-6 shadow-xs"
                  >
                    <div>
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-accent-soft text-brand-accent-ink">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-4 font-serif text-lg font-bold text-brand-ink">
                        {card.title}
                      </h3>
                      <ul className="mt-4 space-y-2.5 text-sm text-brand-ink-secondary">
                        {card.points.map((pt) => (
                          <li key={pt} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      href={card.href}
                      className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary hover:text-brand-accent-ink"
                    >
                      <span>{card.cta}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-14 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Comparison FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={COMPARE_FAQS} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
