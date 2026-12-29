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
  title: "Nikah Registrar Office in Islamabad — Same-Day ICT & MoFA-Ready Nikah",
  description:
    "Book a private Nikah Registrar Office appointment in Islamabad (ICT Union Councils across F-6, F-7, F-8, F-10, G-9, E-11) for same-day Nikah Nama, NADRA MRC, and MoFA attestation.",
  path: "/traditional-nikah/islamabad/registrar-office",
  keywords: [
    "Nikah Registrar Office in Islamabad",
    "Nikah Qazi Office in Islamabad",
    "ICT Union Council Nikah Office Islamabad",
    "Nikah in Registrar Chamber Islamabad",
    "MoFA Ready Nikah Islamabad",
    "Urgent Nikah Registration Islamabad",
  ],
});

const ISLAMABAD_AUTHORITIES = [
  {
    authority: "ICT Urban Union Councils (CDA Sectors)",
    coverage: "F-6, F-7, F-8, F-10, F-11, G-9, G-10, G-11, I-8 & E-11",
    timeline: "3–5 working days for computerized NADRA MRC",
  },
  {
    authority: "ICT Rural Union Councils",
    coverage: "Chak Shahzad, Bani Gala, Bara Kahu, Tarnol & Lehtrar Road",
    timeline: "4–7 working days via designated ICT Union Council",
  },
  {
    authority: "MoFA Attestation Pipeline (Constitution Ave)",
    coverage: "Required for UK, USA, UAE, Saudi & Canadian spouse visas",
    timeline: "Same-day / next-day MoFA attestation once NADRA MRC is issued",
  },
];

const ISLAMABAD_DOCS = [
  {
    status: "Pakistani Citizens (First Marriage)",
    docs: "Original 18+ CNICs + 2 passport photos each + 2 adult Muslim witnesses with original CNICs",
  },
  {
    status: "Foreign National / Dual Citizen",
    docs: "Valid Passport, Pakistani Visa / NICOP / POC, and Free-Status affidavit where required",
  },
  {
    status: "Divorced Applicant",
    docs: "Original CNIC + Union Council / NADRA Divorce Effectiveness Certificate (Talaq / Khula)",
  },
  {
    status: "Widowed Applicant",
    docs: "Original CNIC + NADRA Death Certificate of late spouse",
  },
];

const ISLAMABAD_CHAMBER_STEPS = [
  {
    step: "01",
    title: "WhatsApp CNIC / Passport Pre-Check",
    detail: "Share documents beforehand so spellings match passports—essential for Islamabad MoFA and embassy attestation.",
  },
  {
    step: "02",
    title: "Private 60-Minute Chamber Slot",
    detail: "Arrive with two witnesses at the licensed Islamabad registrar's office in a calm, discreet setting.",
  },
  {
    step: "03",
    title: "Immediate Stamped Nikah Nama",
    detail: "Complete the Khutbah, Ijab-o-Qubool, and signatures, receiving official stamped copies on the spot.",
  },
  {
    step: "04",
    title: "ICT Entry, NADRA MRC & MoFA",
    detail: "Entered in the ICT Union Council register for fast NADRA MRC issuance and Constitution Avenue MoFA attestation.",
  },
];

const ISLAMABAD_OFFICE_REVIEWS = [
  {
    couple: "Usman & Hira",
    area: "Sector F-8 Chamber, Islamabad",
    quote:
      "We needed clean, embassy-ready paperwork for our UK spouse visa. The registrar matched every passport spelling and guided us to get our NADRA MRC in 4 days.",
  },
  {
    couple: "Hassan & Maria",
    area: "G-10 Registrar Office, Islamabad",
    quote:
      "Private, respectful, and finished in under an hour. Zero hassle.",
  },
  {
    couple: "Noman & Sana",
    area: "F-10 Markaz, Islamabad",
    quote:
      "Transparent charges and immediate stamped Nikah Nama copies.",
  },
];

const ISLAMABAD_OFFICE_FAQS = [
  {
    question: "How long does a Registrar Office Nikah in Islamabad take?",
    answer:
      "With documents pre-verified on WhatsApp, the private chamber ceremony, signing, and stamped Nikah Nama issuance take 45 to 60 minutes.",
  },
  {
    question: "Can foreign nationals or dual citizens marry at a Registrar Office in Islamabad?",
    answer:
      "Yes. Foreign nationals present their valid passport and visa/POC/NICOP, and our ICT registrar ensures accurate passport-matched entries for MoFA and embassy legalization.",
  },
  {
    question: "How quickly can we get NADRA MRC and MoFA attestation in Islamabad?",
    answer:
      "ICT Union Councils typically issue the computerized NADRA MRC within 3 to 5 working days, after which MoFA attestation on Constitution Avenue can be completed.",
  },
  {
    question: "What is the difference between a Nikah Registrar Office and Court Marriage in Islamabad?",
    answer:
      "A Nikah Registrar Office handles mutual-consent Nikah solemnization and ICT registration, while Court Marriage in Islamabad adds Family Law Advocate Free-Will Affidavits for extra legal protection.",
  },
  {
    question: "Is the Registrar Office appointment private?",
    answer:
      "Yes. Chamber appointments are scheduled privately for the couple, two witnesses, and close family members.",
  },
  {
    question: "Do we need to bring witnesses to the Islamabad Registrar Office?",
    answer:
      "Yes—two adult Muslim witnesses with original valid CNICs must be physically present to sign the Nikah Nama.",
  },
  {
    question: "Can divorced or widowed applicants book a Registrar Office Nikah in Islamabad?",
    answer:
      "Yes. Divorced applicants bring their official Union Council / NADRA Divorce Certificate, and widowed applicants bring the NADRA Death Certificate.",
  },
  {
    question: "Which Islamabad sectors are closest to your Registrar Office chambers?",
    answer:
      "We offer convenient chamber slots near F-8, F-10, G-9, and G-10 with easy sector parking.",
  },
];

async function IslamabadOfficeProviders() {
  const providers = await getProvidersByService("TRADITIONAL_NIKAH", "Islamabad");
  return (
    <ServiceProvidersList
      providers={providers}
      serviceType="TRADITIONAL_NIKAH"
      initialCity="Islamabad"
      hideCityFilter
    />
  );
}

export default function IslamabadRegistrarOfficeNikahPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Traditional Nikah", path: "/traditional-nikah" },
      { name: "Islamabad", path: "/traditional-nikah/islamabad" },
      { name: "Registrar Office", path: "/traditional-nikah/islamabad/registrar-office" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Nikah at Registrar Office in Islamabad",
      serviceType: "ICT Nikah Registrar Office & Registration",
      provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
      areaServed: { "@type": "City", name: "Islamabad" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: ISLAMABAD_OFFICE_FAQS.map((f) => ({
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
            { label: "Islamabad", href: "/traditional-nikah/islamabad" },
            { label: "Registrar Office" },
          ]}
          badge="Islamabad · Same-Day ICT Chamber"
          title="Nikah at Registrar Office in Islamabad"
          description="Book a private, same-day Nikah at an ICT-licensed Nikah Registrar &amp; Qazi Office in Islamabad—with immediate Nikah Nama issuance, NADRA MRC registration, and MoFA attestation readiness."
          imageSrc={VENUE_IMAGES["registrar-office"]}
          imageAlt="Official Nikah Registrar desk and ICT marriage register in Islamabad"
          primaryCta={{ label: "Book Office Appointment", href: "#providers" }}
          secondaryCta={{ label: "All Islamabad Venues", href: "/traditional-nikah/islamabad" }}
        />

        <section id="providers" className="border-t border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Registered Nikah Khawans &amp; Registrars in Islamabad
            </h2>
            <p className="mt-2 text-sm text-brand-ink-secondary">
              Message on WhatsApp to reserve a private chamber appointment in Islamabad and pre-verify your CNICs or Passports.
            </p>
            <div className="mt-8">
              <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-brand-bg" />}>
                <IslamabadOfficeProviders />
              </Suspense>
            </div>
          </div>
        </section>

        {/* ICT Authorities & Documents Matrix */}
        <section className="border-t border-brand-border bg-brand-bg py-14 sm:py-16">
          <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
            <div>
              <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
                ICT Union Councils, NADRA MRC &amp; MoFA Timelines
              </h2>
              <div className="mt-6 overflow-x-auto rounded-2xl border border-brand-border bg-brand-surface shadow-xs">
                <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-brand-border bg-brand-surface-warm text-xs uppercase tracking-wider text-brand-ink-secondary">
                      <th className="px-5 py-3.5 font-semibold">Authority / Pipeline</th>
                      <th className="px-5 py-3.5 font-semibold">Islamabad Coverage</th>
                      <th className="px-5 py-3.5 font-semibold">Processing Timeline</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-border">
                    {ISLAMABAD_AUTHORITIES.map((row) => (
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
                Required Documents by Applicant Category
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                {ISLAMABAD_DOCS.map((item) => (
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

        {/* Chamber Process */}
        <section className="border-t border-brand-border bg-brand-surface-warm py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              60-Minute Registrar Chamber Process in Islamabad
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {ISLAMABAD_CHAMBER_STEPS.map((item) => (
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
          headingId="islamabad-office-summary"
          eyebrow="Islamabad Registrar Office"
          title="Quick Summary for Registrar Office Nikah in Islamabad"
          directAnswer="A Registrar Office Nikah in Islamabad takes 45–60 minutes inside a private ICT-licensed chamber, giving you stamped Nikah Nama copies on the spot and fast 3–5 day NADRA MRC issuance ready for MoFA attestation."
          rows={[
            { label: "Appointment Time", value: "45–60 minutes (same-day Nikah Nama)" },
            { label: "Authority", value: "Islamabad Capital Territory (ICT) Union Councils" },
            { label: "NADRA MRC", value: "3–5 working days after ICT entry" },
            { label: "MoFA Attestation", value: "Ready for Constitution Avenue MoFA legalization" },
          ]}
        />

        {/* Reviews */}
        <section className="border-t border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Islamabad Registrar Office Reviews
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {ISLAMABAD_OFFICE_REVIEWS.map((rev) => (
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
              Islamabad Registrar Office Nikah FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={ISLAMABAD_OFFICE_FAQS} />
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link href="/traditional-nikah/islamabad/mosque" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Masjid Nikah in Islamabad</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/traditional-nikah/islamabad/shadi-hall" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Shadi Hall Nikah in Islamabad</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/traditional-nikah/islamabad/home" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Nikah at Home in Islamabad</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
