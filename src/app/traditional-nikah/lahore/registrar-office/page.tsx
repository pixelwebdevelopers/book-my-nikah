import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileSignature, Scale } from "lucide-react";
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
  title: "Nikah Registrar Office in Lahore — Same-Day Nikah & MCL/LCB Registration",
  description:
    "Book a private Nikah Registrar Office appointment in Lahore (MCL Union Councils, Lahore Cantonment Board LCB, Walton Cantt, Gulberg, Model Town) for same-day Nikah and NADRA-ready Nikah Nama.",
  path: "/traditional-nikah/lahore/registrar-office",
  keywords: [
    "Nikah Registrar Office in Lahore",
    "Nikah Qazi Office in Lahore",
    "Union Council Nikah Office Lahore",
    "Nikah in Registrar Chamber Lahore",
    "LCB Nikah Registrar Office Lahore",
    "Urgent Nikah Registration Lahore",
  ],
});

const LAHORE_AUTHORITIES = [
  {
    authority: "Metropolitan Corporation Lahore (MCL)",
    coverage: "Gulberg, Model Town, Johar Town, Wapda Town, Bahria Town & Walled City",
    mrcTimeline: "3–7 working days via local MCL Union Council office",
  },
  {
    authority: "Lahore Cantonment Board (LCB)",
    coverage: "Lahore Cantt, Cavalry Ground, Askari & Tufail Road",
    mrcTimeline: "3–5 working days via LCB NADRA / Registration counter",
  },
  {
    authority: "Walton Cantonment Board (WCB)",
    coverage: "DHA Phases 1–5, Walton Road, Nishat Colony & Model Colony",
    mrcTimeline: "3–6 working days via Walton Cantonment office",
  },
];

const LAHORE_DOCUMENTS = [
  {
    status: "First-Time Unmarried Couple",
    docs: "Original 18+ CNICs (or Passport/NICOP) + 2 passport photos each + 2 adult Muslim witnesses with original CNICs",
  },
  {
    status: "Divorced Applicant",
    docs: "Original CNIC + Union Council / NADRA Divorce Effectiveness Certificate (Talaq or Khula)",
  },
  {
    status: "Widowed Applicant",
    docs: "Original CNIC + NADRA Death Certificate of previous spouse",
  },
  {
    status: "Overseas / Foreign National",
    docs: "Valid Passport, Pakistani Visa / NICOP / POC, and Free-Status or Embassy NOC where applicable",
  },
];

const LAHORE_OFFICE_STEPS = [
  {
    step: "01",
    title: "WhatsApp Document Pre-Check",
    detail: "Send CNIC copies and Haq Mehr / Columns 13–19 details beforehand so your Lahore registrar prepares the Punjab Nikah Nama in advance.",
  },
  {
    step: "02",
    title: "Private Chamber Appointment",
    detail: "Visit the licensed Nikah Registrar's office with two adult witnesses—no courtroom crowds or public delays.",
  },
  {
    step: "03",
    title: "Khutbah, Ijab-o-Qubool & Signing",
    detail: "Our Nikah Khawan conducts the ceremony, verifies signatures/thumbprints, and hands over stamped Nikah Nama copies immediately.",
  },
  {
    step: "04",
    title: "MCL / LCB Entry & NADRA MRC",
    detail: "Your marriage is entered in the official register for fast NADRA MRC issuance and MoFA attestation.",
  },
];

const LAHORE_OFFICE_REVIEWS = [
  {
    couple: "Salman & Iqra",
    area: "Gulberg Registrar Chamber, Lahore",
    quote:
      "We needed a clean, quick, and properly documented Nikah before my husband flew back to the UK. Everything was completed in 55 minutes and our NADRA MRC came in 4 days.",
  },
  {
    couple: "Adeel & Sadia",
    area: "Lahore Cantt (LCB) Office",
    quote:
      "Very respectful and private setting. The registrar explained every Punjab Nikah Nama column clearly before taking signatures.",
  },
  {
    couple: "Fawad & Maryam",
    area: "Model Town, Lahore",
    quote:
      "Zero middlemen and transparent fees. Pre-checking our CNICs on WhatsApp saved us from any waiting.",
  },
];

const LAHORE_OFFICE_FAQS = [
  {
    question: "How long does a Nikah at a Registrar Office in Lahore take?",
    answer:
      "When CNICs and Haq Mehr details are pre-checked on WhatsApp, the chamber ceremony, signing, and stamped Nikah Nama handover take 45 to 75 minutes.",
  },
  {
    question: "Is a Registrar Office Nikah in Lahore valid for NADRA MRC and spouse visas?",
    answer:
      "Yes. It produces the official 4-part Punjab Urdu Nikah Nama entered in the MCL, LCB, or Walton Cantonment register, which is fully valid for NADRA MRC and MoFA / Embassy attestation.",
  },
  {
    question: "Where are the Nikah Registrar offices located in Lahore?",
    answer:
      "We arrange private chamber appointments across central Lahore zones including Gulberg, Model Town, Johar Town, and Lahore Cantt (LCB), plus nearby Aiwan-e-Adl if advocate affidavits are needed.",
  },
  {
    question: "What is the difference between a Nikah Registrar Office and Court Marriage in Lahore?",
    answer:
      "A Nikah Registrar Office is ideal for straightforward mutual-consent Nikah and Union Council registration, while Court Marriage in Lahore adds Family Law Advocate Free-Will Affidavits when extra legal protection is desired.",
  },
  {
    question: "Can overseas Pakistanis visiting Lahore on a short trip book an urgent Registrar Office Nikah?",
    answer:
      "Yes. Same-day chamber appointments allow overseas visitors to receive stamped Nikah Nama copies immediately and apply for NADRA MRC & MoFA attestation within days.",
  },
  {
    question: "What documents do divorced or widowed applicants need in Lahore?",
    answer:
      "Divorced applicants must bring their official Union Council / NADRA Divorce Effectiveness Certificate, and widowed applicants must bring the NADRA Death Certificate.",
  },
  {
    question: "How many witnesses must accompany us to the Registrar Office?",
    answer:
      "Two adult Muslim witnesses with valid original CNICs must be physically present at the chamber to sign the Nikah Nama.",
  },
  {
    question: "Are Registrar Office appointments in Lahore private?",
    answer:
      "Yes. Appointments are scheduled privately for the couple, witnesses, and immediate family members.",
  },
];

async function LahoreOfficeProviders() {
  const providers = await getProvidersByService("TRADITIONAL_NIKAH", "Lahore");
  return (
    <ServiceProvidersList
      providers={providers}
      serviceType="TRADITIONAL_NIKAH"
      initialCity="Lahore"
      hideCityFilter
    />
  );
}

export default function LahoreRegistrarOfficeNikahPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Traditional Nikah", path: "/traditional-nikah" },
      { name: "Lahore", path: "/traditional-nikah/lahore" },
      { name: "Registrar Office", path: "/traditional-nikah/lahore/registrar-office" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Nikah at Registrar Office in Lahore",
      serviceType: "Nikah Registrar Office & Same-Day Registration",
      provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
      areaServed: { "@type": "City", name: "Lahore" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: LAHORE_OFFICE_FAQS.map((f) => ({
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
            { label: "Lahore", href: "/traditional-nikah/lahore" },
            { label: "Registrar Office" },
          ]}
          badge="Lahore · Same-Day MCL & LCB Chamber"
          title="Nikah at Registrar Office in Lahore"
          description="Book a private, same-day Nikah at a licensed Nikah Registrar &amp; Qazi Office in Lahore—covering MCL Union Councils, Lahore Cantonment Board (LCB), and Walton Cantt with immediate Nikah Nama issuance."
          imageSrc={VENUE_IMAGES["registrar-office"]}
          imageAlt="Official Nikah Registrar desk and Punjab marriage register in Lahore"
          primaryCta={{ label: "Book Office Appointment", href: "#providers" }}
          secondaryCta={{ label: "All Lahore Venues", href: "/traditional-nikah/lahore" }}
        />

        <section id="providers" className="border-t border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Registered Nikah Khawans &amp; Registrars in Lahore
            </h2>
            <p className="mt-2 text-sm text-brand-ink-secondary">
              Message on WhatsApp to book a private chamber slot in Gulberg, Model Town, Johar Town, or Lahore Cantt.
            </p>
            <div className="mt-8">
              <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-brand-bg" />}>
                <LahoreOfficeProviders />
              </Suspense>
            </div>
          </div>
        </section>

        {/* Authorities Table & Required Documents */}
        <section className="border-t border-brand-border bg-brand-bg py-14 sm:py-16">
          <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
            <div>
              <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
                Lahore Registration Authorities &amp; NADRA MRC Timelines
              </h2>
              <div className="mt-6 overflow-x-auto rounded-2xl border border-brand-border bg-brand-surface shadow-xs">
                <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-brand-border bg-brand-surface-warm text-xs uppercase tracking-wider text-brand-ink-secondary">
                      <th className="px-5 py-3.5 font-semibold">Authority</th>
                      <th className="px-5 py-3.5 font-semibold">Lahore Areas Covered</th>
                      <th className="px-5 py-3.5 font-semibold">NADRA MRC Timeline</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-border">
                    {LAHORE_AUTHORITIES.map((row) => (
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
                {LAHORE_DOCUMENTS.map((item) => (
                  <div key={item.status} className="rounded-2xl border border-brand-border bg-brand-surface p-5 shadow-xs">
                    <div className="flex items-center gap-2 text-brand-primary">
                      <FileSignature className="h-4 w-4" />
                      <h3 className="font-serif text-base font-bold text-brand-ink">{item.status}</h3>
                    </div>
                    <p className="mt-2 text-sm text-brand-ink-secondary">{item.docs}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 60-90 Min Workflow */}
        <section className="border-t border-brand-border bg-brand-surface-warm py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Same-Day Registrar Office Workflow in Lahore
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {LAHORE_OFFICE_STEPS.map((item) => (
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

        <AeoSummaryTable
          headingId="lahore-office-summary"
          eyebrow="Lahore Registrar Office"
          title="Quick Summary for Registrar Office Nikah in Lahore"
          directAnswer="A Registrar Office Nikah in Lahore takes 45–75 minutes in a private licensed chamber across Gulberg, Model Town, or Lahore Cantt. You receive stamped Punjab Nikah Nama copies immediately and can collect your NADRA MRC within 3–7 working days."
          rows={[
            { label: "Appointment Duration", value: "45–75 minutes (same-day Nikah Nama)" },
            { label: "Authorities", value: "MCL Union Councils, LCB, Walton Cantonment" },
            { label: "Witnesses", value: "2 adult Muslim witnesses with original CNICs" },
            { label: "MoFA / Visa Ready", value: "Yes — eligible for NADRA MRC & MoFA attestation" },
          ]}
        />

        {/* Reviews */}
        <section className="border-t border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Lahore Registrar Office Couple Reviews
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {LAHORE_OFFICE_REVIEWS.map((rev) => (
                <figure key={rev.couple} className="rounded-2xl border border-brand-border bg-brand-bg p-6 shadow-xs">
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

        <section className="border-t border-brand-border bg-brand-surface-warm py-14 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Lahore Registrar Office Nikah FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={LAHORE_OFFICE_FAQS} />
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link href="/traditional-nikah/lahore/mosque" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Masjid Nikah in Lahore</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/traditional-nikah/lahore/shadi-hall" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-bg px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Shadi Hall Nikah in Lahore</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/traditional-nikah/lahore/home" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Nikah at Home in Lahore</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
