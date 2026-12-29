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
  title: "Nikah Registrar Office in Faisalabad — MCF Same-Day Nikah & Registration",
  description:
    "Book a private Nikah Registrar Office appointment in Faisalabad (MCF Union Councils across D Ground, Peoples Colony, Civil Lines, Madina Town) for same-day Nikah Nama and NADRA MRC.",
  path: "/traditional-nikah/faisalabad/registrar-office",
  keywords: [
    "Nikah Registrar Office in Faisalabad",
    "Nikah Qazi Office in Faisalabad",
    "Union Council Nikah Office Faisalabad",
    "Nikah in Registrar Chamber Faisalabad",
    "MCF Nikah Registration Faisalabad",
    "Urgent Nikah Registration Faisalabad",
  ],
});

const FAISALABAD_AUTHORITIES = [
  {
    authority: "Municipal Corporation Faisalabad (MCF)",
    coverage: "D Ground, Peoples Colony, Madina Town, Civil Lines, Samanabad & Ghanta Ghar",
    timeline: "3–7 working days for computerized NADRA MRC",
  },
  {
    authority: "District Council Faisalabad",
    coverage: "Canal Road outer schemes, FDA City, Wapda City & Chak Jhumra",
    timeline: "4–7 working days via local Union Council office",
  },
  {
    authority: "MoFA & Visa Legalization Readiness",
    coverage: "Required for UK, Europe, UAE & Saudi spouse visas",
    timeline: "Eligible immediately once NADRA MRC is issued",
  },
];

const FAISALABAD_DOCS = [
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

const FAISALABAD_CHAMBER_STEPS = [
  {
    step: "01",
    title: "WhatsApp CNIC Pre-Check",
    detail: "Share CNICs and Haq Mehr / Columns 13–19 details beforehand so your Faisalabad registrar drafts the Nikah Nama in advance.",
  },
  {
    step: "02",
    title: "Private Chamber Slot",
    detail: "Arrive with two adult witnesses at the licensed registrar's office in Civil Lines, D Ground, or Peoples Colony.",
  },
  {
    step: "03",
    title: "Immediate Nikah Nama Copies",
    detail: "Complete the Khutbah, Ijab-o-Qubool, and signatures, receiving stamped Punjab Nikah Nama copies on the spot.",
  },
  {
    step: "04",
    title: "MCF Entry & NADRA MRC",
    detail: "Entered into the Faisalabad Union Council register for fast NADRA MRC issuance and MoFA attestation.",
  },
];

const FAISALABAD_OFFICE_REVIEWS = [
  {
    couple: "Waqas & Sana",
    area: "Civil Lines Chamber, Faisalabad",
    quote:
      "Honest guidance and zero delays. Everything was completed privately in under an hour.",
  },
  {
    couple: "Kamran & Areeba",
    area: "Peoples Colony, Faisalabad",
    quote:
      "Clean paperwork and immediate stamped Nikah Nama copies for our NADRA MRC.",
  },
  {
    couple: "Fawad & Iqra",
    area: "D Ground, Faisalabad",
    quote:
      "Pre-checking CNICs on WhatsApp saved us multiple trips.",
  },
];

const FAISALABAD_OFFICE_FAQS = [
  {
    question: "How long does a Registrar Office Nikah in Faisalabad take?",
    answer:
      "With documents pre-checked on WhatsApp, the private chamber ceremony, signing, and stamped Nikah Nama handover take 45 to 60 minutes.",
  },
  {
    question: "Which authority issues NADRA MRC in Faisalabad?",
    answer:
      "City areas register through Municipal Corporation Faisalabad (MCF) Union Councils, and outer schemes through District Council Faisalabad Union Councils.",
  },
  {
    question: "Is a Registrar Office Nikah in Faisalabad valid for MoFA attestation and visas?",
    answer:
      "Yes. It produces the official 4-part Punjab Urdu Nikah Nama entered in the Faisalabad Union Council register, fully eligible for NADRA MRC and MoFA attestation.",
  },
  {
    question: "What is the difference between a Nikah Registrar Office and Court Marriage in Faisalabad?",
    answer:
      "A Nikah Registrar Office handles mutual-consent Nikah solemnization and Union Council registration, while Court Marriage in Faisalabad includes Family Law Advocate Free-Will Affidavits near District Courts.",
  },
  {
    question: "Is the chamber appointment private?",
    answer:
      "Yes. Appointments are scheduled privately for the couple, two witnesses, and immediate family.",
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
    question: "Where are your Faisalabad Registrar Office chambers located?",
    answer:
      "We arrange private chamber slots across Civil Lines, D Ground, and Peoples Colony.",
  },
];

async function FaisalabadOfficeProviders() {
  const providers = await getProvidersByService("TRADITIONAL_NIKAH", "Faisalabad");
  return (
    <ServiceProvidersList
      providers={providers}
      serviceType="TRADITIONAL_NIKAH"
      initialCity="Faisalabad"
      hideCityFilter
    />
  );
}

export default function FaisalabadRegistrarOfficeNikahPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Traditional Nikah", path: "/traditional-nikah" },
      { name: "Faisalabad", path: "/traditional-nikah/faisalabad" },
      { name: "Registrar Office", path: "/traditional-nikah/faisalabad/registrar-office" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Nikah at Registrar Office in Faisalabad",
      serviceType: "MCF Nikah Registrar Office & Registration",
      provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
      areaServed: { "@type": "City", name: "Faisalabad" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAISALABAD_OFFICE_FAQS.map((f) => ({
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
            { label: "Faisalabad", href: "/traditional-nikah/faisalabad" },
            { label: "Registrar Office" },
          ]}
          badge="Faisalabad · Same-Day MCF Chamber"
          title="Nikah at Registrar Office in Faisalabad"
          description="Book a private, same-day Nikah at a licensed Nikah Registrar &amp; Qazi Office in Faisalabad—covering MCF Union Councils across Civil Lines, D Ground, Peoples Colony, and Madina Town."
          imageSrc={VENUE_IMAGES["registrar-office"]}
          imageAlt="Official Nikah Registrar desk and marriage register in Faisalabad"
          primaryCta={{ label: "Book Office Appointment", href: "#providers" }}
          secondaryCta={{ label: "All Faisalabad Venues", href: "/traditional-nikah/faisalabad" }}
        />

        <section id="providers" className="border-t border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Registered Nikah Khawans &amp; Registrars in Faisalabad
            </h2>
            <p className="mt-2 text-sm text-brand-ink-secondary">
              Message on WhatsApp to book a private chamber slot in Civil Lines, D Ground, or Peoples Colony.
            </p>
            <div className="mt-8">
              <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-brand-bg" />}>
                <FaisalabadOfficeProviders />
              </Suspense>
            </div>
          </div>
        </section>

        {/* Authorities & Documents */}
        <section className="border-t border-brand-border bg-brand-bg py-14 sm:py-16">
          <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
            <div>
              <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
                Faisalabad Authorities &amp; NADRA MRC Timelines
              </h2>
              <div className="mt-6 overflow-x-auto rounded-2xl border border-brand-border bg-brand-surface shadow-xs">
                <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-brand-border bg-brand-surface-warm text-xs uppercase tracking-wider text-brand-ink-secondary">
                      <th className="px-5 py-3.5 font-semibold">Authority</th>
                      <th className="px-5 py-3.5 font-semibold">Faisalabad Areas Covered</th>
                      <th className="px-5 py-3.5 font-semibold">NADRA MRC Timeline</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-border">
                    {FAISALABAD_AUTHORITIES.map((row) => (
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
                {FAISALABAD_DOCS.map((item) => (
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
              60-Minute Registrar Chamber Process in Faisalabad
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {FAISALABAD_CHAMBER_STEPS.map((item) => (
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
          headingId="faisalabad-office-summary"
          eyebrow="Faisalabad Registrar Office"
          title="Quick Summary for Registrar Office Nikah in Faisalabad"
          directAnswer="A Registrar Office Nikah in Faisalabad takes 45–60 minutes in a private licensed chamber across Civil Lines, D Ground, or Peoples Colony, issuing stamped Punjab Nikah Nama copies immediately for NADRA MRC."
          rows={[
            { label: "Appointment Time", value: "45–60 minutes (same-day Nikah Nama)" },
            { label: "Authorities", value: "Municipal Corporation Faisalabad (MCF) / District UC" },
            { label: "NADRA MRC", value: "3–7 working days after register entry" },
            { label: "Witnesses", value: "2 adult Muslim witnesses with original CNICs" },
          ]}
        />

        {/* Reviews */}
        <section className="border-t border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Faisalabad Registrar Office Reviews
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {FAISALABAD_OFFICE_REVIEWS.map((rev) => (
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
              Faisalabad Registrar Office Nikah FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={FAISALABAD_OFFICE_FAQS} />
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link href="/traditional-nikah/faisalabad/mosque" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Masjid Nikah in Faisalabad</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/traditional-nikah/faisalabad/shadi-hall" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Shadi Hall Nikah in Faisalabad</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/traditional-nikah/faisalabad/home" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Nikah at Home in Faisalabad</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
