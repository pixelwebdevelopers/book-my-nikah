import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileSignature } from "lucide-react";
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
  title: "Nikah Registrar Office in Rawalpindi — RCB, CCB & MCR Registration",
  description:
    "Book a private Nikah Registrar Office appointment in Rawalpindi (RCB Saddar, CCB Chaklala Scheme III, MCR Satellite Town, Bahria Town) for same-day Nikah Nama and NADRA MRC.",
  path: "/traditional-nikah/rawalpindi/registrar-office",
  keywords: [
    "Nikah Registrar Office in Rawalpindi",
    "Nikah Qazi Office in Rawalpindi",
    "RCB CCB Nikah Registrar Office",
    "Union Council Nikah Office Rawalpindi",
    "Nikah in Registrar Chamber Rawalpindi",
    "Urgent Nikah Registration Rawalpindi",
  ],
});

const RAWALPINDI_AUTHORITIES = [
  {
    authority: "Rawalpindi Cantonment Board (RCB)",
    coverage: "Saddar, Mall Road, Peshawar Road, Westridge & Askari",
    timeline: "3–6 working days for NADRA MRC via RCB office",
  },
  {
    authority: "Chaklala Cantonment Board (CCB)",
    coverage: "Chaklala Scheme III, Gulzar-e-Quaid, Airport Road & Lalazar",
    timeline: "3–6 working days via CCB registration counter",
  },
  {
    authority: "Municipal Corporation Rawalpindi (MCR)",
    coverage: "Satellite Town, Commercial Market, Sadiqabad & Murree Road",
    timeline: "4–7 working days via local MCR Union Council",
  },
];

const RAWALPINDI_DOCS = [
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
    docs: "Valid Passport, Pakistani Visa / NICOP / POC, and Free-Status affidavit where required",
  },
];

const RAWALPINDI_CHAMBER_STEPS = [
  {
    step: "01",
    title: "WhatsApp Document Check",
    detail: "Share CNICs and Haq Mehr / Columns 13–19 details beforehand so your Rawalpindi registrar drafts the Nikah Nama in advance.",
  },
  {
    step: "02",
    title: "Private Chamber Slot",
    detail: "Arrive with two adult witnesses at the licensed registrar's office in Saddar, Chaklala, or Satellite Town.",
  },
  {
    step: "03",
    title: "Immediate Nikah Nama Copies",
    detail: "Complete the Khutbah, Ijab-o-Qubool, and signatures, receiving stamped Punjab Nikah Nama copies on the spot.",
  },
  {
    step: "04",
    title: "RCB / CCB / MCR Entry & NADRA MRC",
    detail: "Entered into the official register for fast NADRA MRC issuance and MoFA attestation in nearby Islamabad.",
  },
];

const RAWALPINDI_OFFICE_REVIEWS = [
  {
    couple: "Asad & Nimra",
    area: "Saddar (RCB) Chamber, Rawalpindi",
    quote:
      "Needed an urgent, clean registration before flying back to Dubai. Completed in 50 minutes with zero court crowds.",
  },
  {
    couple: "Imran & Ayesha",
    area: "Chaklala Scheme III (CCB), Rawalpindi",
    quote:
      "Very respectful and organized. Our NADRA MRC was ready in 4 working days.",
  },
  {
    couple: "Tariq & Sadia",
    area: "Satellite Town (MCR), Rawalpindi",
    quote:
      "Clear explanation of Haq Mehr and Columns 13–19, and stamped copies handed over immediately.",
  },
];

const RAWALPINDI_OFFICE_FAQS = [
  {
    question: "How long does a Registrar Office Nikah in Rawalpindi take?",
    answer:
      "With documents pre-checked on WhatsApp, the private chamber ceremony, signing, and stamped Nikah Nama handover take 45 to 60 minutes.",
  },
  {
    question: "Which registration authorities issue NADRA MRC in Rawalpindi?",
    answer:
      "Depending on your residence/chamber location, marriages are registered with Rawalpindi Cantonment Board (RCB), Chaklala Cantonment Board (CCB), or Municipal Corporation Rawalpindi (MCR).",
  },
  {
    question: "Is a Registrar Office Nikah in Rawalpindi valid for MoFA attestation and visas?",
    answer:
      "Yes. It produces the official 4-part Punjab Urdu Nikah Nama entered in RCB/CCB/MCR, fully eligible for NADRA MRC and MoFA attestation (just 20 minutes away in Islamabad).",
  },
  {
    question: "What is the difference between a Nikah Registrar Office and Court Marriage in Rawalpindi?",
    answer:
      "A Nikah Registrar Office handles mutual-consent Nikah solemnization and Union Council/Cantt registration, while Court Marriage in Rawalpindi includes Family Law Advocate Free-Will Affidavits near District Courts / Katcheri.",
  },
  {
    question: "Is the chamber appointment private?",
    answer:
      "Yes. Appointments are private for the couple, two witnesses, and immediate family members.",
  },
  {
    question: "Do we need to bring two witnesses?",
    answer:
      "Yes—two adult Muslim witnesses with original valid CNICs must be physically present.",
  },
  {
    question: "Can divorced or widowed applicants book a Registrar Office Nikah?",
    answer:
      "Yes. Divorced applicants bring their Union Council / NADRA Divorce Certificate, and widowed applicants bring the NADRA Death Certificate.",
  },
  {
    question: "Where are your Rawalpindi Registrar Office chambers located?",
    answer:
      "We arrange private chamber appointments across Saddar, Chaklala Scheme III, and Satellite Town.",
  },
];

async function RawalpindiOfficeProviders() {
  const providers = await getProvidersByService("TRADITIONAL_NIKAH", "Rawalpindi");
  return (
    <ServiceProvidersList
      providers={providers}
      serviceType="TRADITIONAL_NIKAH"
      initialCity="Rawalpindi"
      hideCityFilter
    />
  );
}

export default function RawalpindiRegistrarOfficeNikahPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Traditional Nikah", path: "/traditional-nikah" },
      { name: "Rawalpindi", path: "/traditional-nikah/rawalpindi" },
      { name: "Registrar Office", path: "/traditional-nikah/rawalpindi/registrar-office" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Nikah at Registrar Office in Rawalpindi",
      serviceType: "RCB/CCB/MCR Nikah Registrar Office & Registration",
      provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
      areaServed: { "@type": "City", name: "Rawalpindi" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: RAWALPINDI_OFFICE_FAQS.map((f) => ({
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
            { label: "Rawalpindi", href: "/traditional-nikah/rawalpindi" },
            { label: "Registrar Office" },
          ]}
          badge="Rawalpindi · Same-Day RCB, CCB & MCR Chamber"
          title="Nikah at Registrar Office in Rawalpindi"
          description="Book a private, same-day Nikah at a licensed Nikah Registrar &amp; Qazi Office in Rawalpindi—covering RCB Saddar, CCB Chaklala Scheme III, and MCR Satellite Town with immediate Nikah Nama issuance."
          imageSrc={VENUE_IMAGES["registrar-office"]}
          imageAlt="Official Nikah Registrar desk and marriage register in Rawalpindi"
          primaryCta={{ label: "Book Office Appointment", href: "#providers" }}
          secondaryCta={{ label: "All Rawalpindi Venues", href: "/traditional-nikah/rawalpindi" }}
        />

        <section id="providers" className="border-t border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Registered Nikah Khawans &amp; Registrars in Rawalpindi
            </h2>
            <p className="mt-2 text-sm text-brand-ink-secondary">
              Message on WhatsApp to book a private chamber slot in Saddar, Chaklala Scheme III, or Satellite Town.
            </p>
            <div className="mt-8">
              <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-brand-bg" />}>
                <RawalpindiOfficeProviders />
              </Suspense>
            </div>
          </div>
        </section>

        {/* Authorities & Documents */}
        <section className="border-t border-brand-border bg-brand-bg py-14 sm:py-16">
          <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
            <div>
              <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
                Rawalpindi Authorities &amp; NADRA MRC Timelines
              </h2>
              <div className="mt-6 overflow-x-auto rounded-2xl border border-brand-border bg-brand-surface shadow-xs">
                <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-brand-border bg-brand-surface-warm text-xs uppercase tracking-wider text-brand-ink-secondary">
                      <th className="px-5 py-3.5 font-semibold">Authority</th>
                      <th className="px-5 py-3.5 font-semibold">Rawalpindi Areas Covered</th>
                      <th className="px-5 py-3.5 font-semibold">NADRA MRC Timeline</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-border">
                    {RAWALPINDI_AUTHORITIES.map((row) => (
                      <tr key={row.authority}>
                        <td className="px-5 py-4 font-semibold text-brand-ink">{row.authority}</td>
                        <td className="px-5 py-4 text-brand-ink-secondary">{row.coverage}</td>
                        <td className="px-5 py-4 font-medium text-brand-primary">{row.timeline}</td>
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
                {RAWALPINDI_DOCS.map((item) => (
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

        {/* Chamber Workflow */}
        <section className="border-t border-brand-border bg-brand-surface-warm py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              60-Minute Registrar Chamber Process in Rawalpindi
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {RAWALPINDI_CHAMBER_STEPS.map((item) => (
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
          headingId="rawalpindi-office-summary"
          eyebrow="Rawalpindi Registrar Office"
          title="Quick Summary for Registrar Office Nikah in Rawalpindi"
          directAnswer="A Registrar Office Nikah in Rawalpindi takes 45–60 minutes in a private licensed chamber across Saddar, Chaklala Scheme III, or Satellite Town, issuing stamped Punjab Nikah Nama copies immediately for NADRA MRC and MoFA attestation."
          rows={[
            { label: "Appointment Time", value: "45–60 minutes (same-day Nikah Nama)" },
            { label: "Authorities", value: "RCB (Saddar), CCB (Chaklala), MCR (City)" },
            { label: "NADRA MRC", value: "3–7 working days after register entry" },
            { label: "MoFA Attestation", value: "Ready for MoFA Constitution Ave Islamabad" },
          ]}
        />

        {/* Reviews */}
        <section className="border-t border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Rawalpindi Registrar Office Reviews
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {RAWALPINDI_OFFICE_REVIEWS.map((rev) => (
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
              Rawalpindi Registrar Office Nikah FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={RAWALPINDI_OFFICE_FAQS} />
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link href="/traditional-nikah/rawalpindi/mosque" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Masjid Nikah in Rawalpindi</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/traditional-nikah/rawalpindi/shadi-hall" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Shadi Hall Nikah in Rawalpindi</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/traditional-nikah/rawalpindi/home" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Nikah at Home in Rawalpindi</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
