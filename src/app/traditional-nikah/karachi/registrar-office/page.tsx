import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileSignature, Scale } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getProvidersByService } from "@/lib/services-data";
import { buildBreadcrumbSchema, constructMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHero } from "@/components/layout/PageHero";
import { AeoSummaryTable } from "@/components/services/AeoSummaryTable";
import { ServiceProvidersList } from "@/components/services/ServiceProvidersList";
import { VENUE_IMAGES } from "@/components/services/TraditionalVenueCards";
import { FaqAccordion } from "@/components/home/FaqAccordion";

export const metadata: Metadata = constructMetadata({
  title: "Nikah Registrar Office in Karachi — Same-Day Nikah & Registration",
  description:
    "Book a licensed Nikah Registrar Office appointment in Karachi (TMC Union Councils, Clifton Cantonment Board CBC, Faisal & Malir Cantt) for discreet, same-day Nikah & NADRA-ready Nikah Nama.",
  path: "/traditional-nikah/karachi/registrar-office",
  keywords: [
    "Nikah Registrar Office in Karachi",
    "Nikah Qazi Office in Karachi",
    "Union Council Nikah Office Karachi",
    "Nikah in Registrar Chamber Karachi",
    "Clifton Cantonment Board Nikah Registrar",
    "Urgent Nikah Registration Karachi",
  ],
});

const KARACHI_AUTHORITIES = [
  {
    authority: "Clifton Cantonment Board (CBC)",
    coverage: "DHA Phases 1–8, Clifton Cantonment, Gizri & Defence View",
    mrcTimeline: "Typically 3–7 working days after register entry",
  },
  {
    authority: "Karachi TMC Union Councils (25 Towns)",
    coverage: "Saddar, Gulshan, Jinnah, Nazimabad, Liaquatabad, Korangi, Malir",
    mrcTimeline: "Typically 5–10 working days via relevant TMC UC office",
  },
  {
    authority: "Faisal & Malir Cantonment Boards (FCB / MCB)",
    coverage: "PECHS Cantonment pockets, Shahrah-e-Faisal & Malir Cantt",
    mrcTimeline: "Typically 4–7 working days via Cantonment Board office",
  },
];

const DOCUMENTS_MATRIX = [
  {
    applicant: "First-Time Unmarried Couple",
    docs: "Original 18+ CNICs (or valid Passport/NICOP) + 2 passport photos each + 2 adult witnesses' CNICs",
  },
  {
    applicant: "Divorced Applicant",
    docs: "Original CNIC + Union Council / NADRA Divorce Effectiveness Certificate (Talaq / Khula)",
  },
  {
    applicant: "Widowed Applicant",
    docs: "Original CNIC + NADRA Death Certificate of previous spouse",
  },
  {
    applicant: "Foreign National / Overseas",
    docs: "Valid Passport, Pakistani Visa / POC / NICOP, and NOC or Free-Status affidavit where applicable",
  },
];

const OFFICE_WORKFLOW = [
  {
    step: "01",
    title: "WhatsApp Appointment & Document Check",
    detail: "Share CNICs and marital-status documents beforehand so your registrar office slot and Nikah Nama are prepared before you arrive.",
  },
  {
    step: "02",
    title: "Private 60-Minute Chamber Ceremony",
    detail: "Arrive with two adult witnesses. Our licensed Nikah Khawan verifies 18+ ages under Sindh law, recites the Khutbah, and conducts Ijab-o-Qubool.",
  },
  {
    step: "03",
    title: "Immediate Nikah Nama Issuance",
    detail: "Both spouses and witnesses sign the 4-part Urdu Nikah Nama; you receive your official stamped copies on the spot.",
  },
  {
    step: "04",
    title: "TMC / CBC Entry & NADRA MRC",
    detail: "Your Nikah is entered in the official register so you can apply for the computerized NADRA Marriage Registration Certificate and MoFA attestation.",
  },
];

const OFFICE_FAQS = [
  {
    question: "How long does a Nikah at a Registrar or Qazi Office in Karachi take?",
    answer:
      "When CNICs and Haq Mehr details are pre-verified on WhatsApp, the entire chamber ceremony, signing, and official Nikah Nama issuance take 60 to 90 minutes.",
  },
  {
    question: "Is a Registrar Office Nikah in Karachi valid for NADRA MRC and spouse visas?",
    answer:
      "Yes. It produces the exact same official Form II Urdu Nikah Nama entered in the Karachi TMC Union Council or Cantonment Board register, which is fully accepted for NADRA MRC and MoFA / Embassy attestation.",
  },
  {
    question: "What is the minimum age for a Registrar Office Nikah in Karachi?",
    answer:
      "Under the Sindh Child Marriage Restraint Act 2013, both the bride and groom must be at least 18 years old with original CNICs or NICOPs.",
  },
  {
    question: "Can divorced or widowed individuals book a Registrar Office Nikah?",
    answer:
      "Yes. Divorced applicants simply bring their official Union Council / NADRA Divorce Certificate, and widowed applicants bring the NADRA Death Certificate of their late spouse.",
  },
  {
    question: "Is a Registrar Office Nikah private and discreet?",
    answer:
      "Yes. Chamber appointments are scheduled privately with only the couple, two witnesses, and close family members if desired.",
  },
  {
    question: "What is the difference between a Nikah Registrar Office and Court Marriage in Karachi?",
    answer:
      "A Nikah Registrar Office focuses on straightforward Nikah solemnization and Union Council / CBC registration with mutual consent, whereas Court Marriage in Karachi includes Family Law Advocate affidavits (such as Free-Will Affidavits) for legal protection.",
  },
  {
    question: "Where are your Karachi Nikah Registrar & Qazi Offices located?",
    answer:
      "We arrange private chamber appointments across Clifton/DHA (CBC), Saddar, Gulshan-e-Iqbal, PECHS, and North Nazimabad.",
  },
  {
    question: "Can overseas Pakistanis visiting Karachi book an urgent Registrar Office Nikah?",
    answer:
      "Yes. Same-day chamber slots provide stamped Urdu Nikah Nama copies immediately so your family can apply for NADRA MRC and MoFA attestation right away.",
  },
];

const KARACHI_OFFICE_REVIEWS = [
  {
    couple: "Daniyal & Nimra",
    area: "Clifton (CBC) Chamber, Karachi",
    quote:
      "Professional from the first WhatsApp message. They pre-checked our CNICs a day earlier so the chamber registration took less than an hour.",
  },
  {
    couple: "Rizwan & Amna",
    area: "Gulshan-e-Iqbal TMC, Karachi",
    quote:
      "Private, clean office and transparent charges. Our NADRA MRC was issued in 5 working days.",
  },
  {
    couple: "Fawad & Iqra",
    area: "Saddar Chamber, Karachi",
    quote:
      "Needed an urgent Nikah before flying back to Dubai—stamped copies were handed over immediately.",
  },
];

async function KarachiOfficeProviders() {
  const providers = await getProvidersByService("TRADITIONAL_NIKAH", "Karachi");
  return (
    <ServiceProvidersList
      providers={providers}
      serviceType="TRADITIONAL_NIKAH"
      initialCity="Karachi"
      hideCityFilter
    />
  );
}

export default function KarachiRegistrarOfficeNikahPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Traditional Nikah", path: "/traditional-nikah" },
      { name: "Karachi", path: "/traditional-nikah/karachi" },
      { name: "Registrar Office", path: "/traditional-nikah/karachi/registrar-office" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Nikah at Registrar Office in Karachi",
      serviceType: "Nikah Registrar Office & Same-Day Registration",
      provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
      areaServed: { "@type": "City", name: "Karachi" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: OFFICE_FAQS.map((f) => ({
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
            { label: "Traditional Nikah", href: "/traditional-nikah" },
            { label: "Karachi", href: "/traditional-nikah/karachi" },
            { label: "Registrar Office" },
          ]}
          badge="Karachi · Same-Day Registered Chamber"
          title="Nikah at Registrar Office in Karachi"
          description="Book a private, same-day Nikah at a licensed Nikah Registrar &amp; Qazi Office in Karachi—with 18+ Sindh verification, official Nikah Nama issuance, and TMC or CBC registration."
          imageSrc={VENUE_IMAGES["registrar-office"]}
          imageAlt="Official Nikah Registrar desk and marriage register in Karachi"
          primaryCta={{ label: "Book Office Appointment", href: "#providers" }}
          secondaryCta={{ label: "All Karachi Venues", href: "/traditional-nikah/karachi" }}
        />

        <AeoSummaryTable
          headingId="karachi-office-summary"
          eyebrow="Karachi Registrar Office"
          title="Same-Day Registrar Office Nikah in Karachi"
          directAnswer="A Registrar Office Nikah in Karachi is a private 60–90 minute ceremony inside a licensed Nikah Registrar's chamber. Both partners must be 18+ under Sindh law with original CNICs and two witnesses, receiving stamped Urdu Nikah Nama copies immediately."
          rows={[
            { label: "Appointment Time", value: "60–90 minutes (same-day Nikah Nama)" },
            { label: "Minimum Age (Sindh)", value: "Strictly 18+ years for bride and groom" },
            { label: "Authorities", value: "Karachi TMC Union Councils, CBC, FCB, MCB" },
            { label: "NADRA MRC Ready", value: "Yes — eligible for MRC & MoFA attestation" },
          ]}
        />

        <section id="providers" className="border-t border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Registered Nikah Khawans &amp; Registrars in Karachi
            </h2>
            <p className="mt-2 text-sm text-brand-ink-secondary">
              Message on WhatsApp to book a private chamber slot and pre-verify your CNICs.
            </p>
            <div className="mt-8">
              <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-brand-bg" />}>
                <KarachiOfficeProviders />
              </Suspense>
            </div>
          </div>
        </section>

        {/* 90-Minute Workflow */}
        <section className="border-t border-brand-border bg-brand-surface-warm py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              90-Minute Registrar Office Process in Karachi
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {OFFICE_WORKFLOW.map((item) => (
                <article key={item.step} className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-primary text-xs font-bold text-brand-ink-on-dark">
                    {item.step}
                  </span>
                  <h3 className="mt-4 font-serif text-lg font-bold text-brand-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-ink-secondary">{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* TMC vs Cantonment Authorities & Documents Matrix */}
        <section className="border-t border-brand-border bg-brand-bg py-14 sm:py-16">
          <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
            <div>
              <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
                Karachi Registration Authorities &amp; NADRA MRC Timelines
              </h2>
              <div className="mt-6 overflow-x-auto rounded-2xl border border-brand-border bg-brand-surface shadow-xs">
                <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-brand-border bg-brand-surface-warm text-xs uppercase tracking-wider text-brand-ink-secondary">
                      <th className="px-5 py-3.5 font-semibold">Authority</th>
                      <th className="px-5 py-3.5 font-semibold">Areas Covered</th>
                      <th className="px-5 py-3.5 font-semibold">NADRA MRC Timeline</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-border">
                    {KARACHI_AUTHORITIES.map((row) => (
                      <tr key={row.authority}>
                        <td className="px-5 py-4 font-semibold text-brand-ink">{row.authority}</td>
                        <td className="px-5 py-4 text-brand-ink-secondary">{row.coverage}</td>
                        <td className="px-5 py-4 font-medium text-brand-primary">{row.mrcTimeline}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
                Required Documents by Applicant Status
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                {DOCUMENTS_MATRIX.map((item) => (
                  <div key={item.applicant} className="rounded-2xl border border-brand-border bg-brand-surface p-5 shadow-xs">
                    <div className="flex items-center gap-2 text-brand-primary">
                      <FileSignature className="h-4 w-4" />
                      <h3 className="font-serif text-base font-bold text-brand-ink">{item.applicant}</h3>
                    </div>
                    <p className="mt-2 text-sm text-brand-ink-secondary">{item.docs}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Karachi Registrar Office Reviews */}
        <section className="border-t border-brand-border bg-brand-surface-warm py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Karachi Registrar Office Couple Reviews
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {KARACHI_OFFICE_REVIEWS.map((rev) => (
                <figure key={rev.couple} className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs">
                  <div className="text-sm text-brand-rating" aria-label="5 out of 5 stars">★★★★★</div>
                  <blockquote className="mt-3 text-sm leading-relaxed text-brand-ink-secondary">
                    &ldquo;{rev.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-4 border-t border-brand-border pt-3 text-xs">
                    <span className="font-semibold text-brand-ink">{rev.couple}</span>
                    <span className="block text-brand-ink-muted">{rev.area}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Karachi Registrar Office Nikah FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={OFFICE_FAQS} />
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link href="/traditional-nikah/karachi/mosque" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-bg px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Masjid Nikah in Karachi</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/traditional-nikah/karachi/shadi-hall" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-bg px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Shadi Hall Nikah in Karachi</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/traditional-nikah/karachi/home" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-bg px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Nikah at Home in Karachi</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
