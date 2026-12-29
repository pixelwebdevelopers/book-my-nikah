import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileCheck2, Home, MapPin, ShieldCheck } from "lucide-react";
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
  title: "Nikah at Home in Islamabad — Book Registered Nikah Khawan & Qazi",
  description:
    "Book an ICT-registered Nikah Khawan & Qazi for a private Nikah at home in Islamabad (F-6, F-7, F-8, F-10, E-7, E-11, Chak Shahzad, Gulberg Greens, DHA, Bahria Enclave) with MoFA-ready registration.",
  path: "/traditional-nikah/islamabad/home",
  keywords: [
    "Nikah at Home in Islamabad",
    "Nikah Khawan for Home Nikah Islamabad",
    "Home Nikah Qazi F-6 F-7 F-10 Islamabad",
    "Chak Shahzad Home Nikah Islamabad",
    "Bilingual Nikah Khawan Islamabad",
  ],
});

const ISLAMABAD_HOME_FORMATS = [
  {
    title: "F-6, F-7 & E-7 Bungalows",
    guests: "20–70 family guests",
    detail: "Quiet garden or drawing-room ceremonies in central Islamabad sectors with bilingual Urdu/English Khutbah and calm document review.",
  },
  {
    title: "E-11, F-11 & Centaurus Apartments",
    guests: "10–25 close relatives",
    detail: "Intimate apartment ceremonies with zero noise disturbance—share tower visitor parking details beforehand on WhatsApp.",
  },
  {
    title: "Chak Shahzad & Gulberg Greens Farmhouses",
    guests: "40–120 guests",
    detail: "Daytime outdoor lawn ceremonies with Margalla or greenbelt backdrop, pardah partition, and on-site Nikah Nama signing.",
  },
];

const ISLAMABAD_SECTORS = [
  "F-6 & F-7",
  "F-8 & F-10",
  "F-11 & E-11",
  "E-7 Hillside",
  "G-9, G-10 & G-11",
  "I-8 & H-8",
  "Chak Shahzad",
  "Bani Gala",
  "Gulberg Greens",
  "DHA Islamabad",
  "Bahria Enclave",
  "Diplomatic Enclave",
];

const ISLAMABAD_HOME_REVIEWS = [
  {
    couple: "Rizwan & Amna",
    area: "Sector F-7, Islamabad",
    quote:
      "We booked for an intimate home Nikah in F-7. Knowing the registrar was ICT-licensed and reviewed every column calmly gave both families complete peace of mind.",
  },
  {
    couple: "Bilal & Sarah",
    area: "E-11, Islamabad",
    quote:
      "My wife's family visited from Canada—the Nikah Khawan explained the Khutbah in English and Urdu and guided us on MoFA attestation.",
  },
  {
    couple: "Tariq & Nadia",
    area: "Bahria Enclave, Islamabad",
    quote:
      "Punctual arrival, clean paperwork, and transparent fee—no hidden charges.",
  },
];

const ISLAMABAD_HOME_FAQS = [
  {
    question: "Can a registered Nikah Khawan visit our home or apartment in Islamabad?",
    answer:
      "Yes. Our ICT-registered Nikah Khawans travel directly to homes, apartments, and farmhouses across F-6, F-7, F-8, F-10, F-11, E-7, E-11, G-11, Chak Shahzad, Gulberg Greens, DHA, and Bahria Enclave.",
  },
  {
    question: "Are bilingual Urdu and English Nikah Khawans available for Home Nikah in Islamabad?",
    answer:
      "Yes. Bilingual scholars fluent in Urdu, English, and Arabic are available—ideal when relatives or friends from abroad attend your home ceremony.",
  },
  {
    question: "Is an at-home Nikah in Islamabad valid for NADRA MRC and MoFA attestation?",
    answer:
      "Yes. Your signed 4-part Urdu Nikah Nama is entered into the Islamabad Capital Territory (ICT) Union Council register, making it eligible for NADRA MRC and MoFA attestation.",
  },
  {
    question: "How many people are legally required for a Home Nikah in Islamabad?",
    answer:
      "Only the bride, groom (or Wakeel), and two adult Muslim witnesses with original 18+ CNICs or Passports are legally required.",
  },
  {
    question: "Can foreign nationals or overseas Pakistanis marry at home in Islamabad?",
    answer:
      "Yes. Foreign nationals present their valid passport and visa/POC/NICOP, and our registrar ensures all spelling matches passport records for smooth embassy/visa processing.",
  },
  {
    question: "How long does a Home Nikah ceremony take?",
    answer:
      "With CNICs pre-verified via WhatsApp, the ceremony, signatures, and Dua take 30 to 45 minutes.",
  },
  {
    question: "Can we review Haq Mehr and Columns 13–19 before the registrar arrives?",
    answer:
      "Yes. Send your Haq Mehr and Columns 13–19 preferences on WhatsApp beforehand so we draft the Nikah Nama cleanly for your family's review.",
  },
  {
    question: "Do you cover Bani Gala, Chak Shahzad, and Gulberg Greens for home visits?",
    answer:
      "Yes. Simply share your house/farmhouse pin on WhatsApp when confirming your slot.",
  },
];

async function IslamabadHomeProviders() {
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

export default function IslamabadHomeNikahPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Traditional Nikah", path: "/traditional-nikah" },
      { name: "Islamabad", path: "/traditional-nikah/islamabad" },
      { name: "Home", path: "/traditional-nikah/islamabad/home" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Nikah Khawan for Home Nikah in Islamabad",
      serviceType: "At-Home Nikah & ICT Registration",
      provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
      areaServed: { "@type": "City", name: "Islamabad" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: ISLAMABAD_HOME_FAQS.map((f) => ({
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
            { label: "Home Nikah" },
          ]}
          badge="Islamabad · Private Home & Lawn Ceremony"
          title="Nikah Khawan for Home Nikah in Islamabad"
          description="Book an ICT-registered, bilingual Nikah Khawan & Qazi for a peaceful Nikah at your Islamabad home, apartment, or farmhouse across F-6, F-7, F-8, F-10, E-11, Chak Shahzad, and DHA."
          imageSrc={VENUE_IMAGES.home}
          imageAlt="Warm Islamabad home drawing room arranged for an intimate family Nikah"
          primaryCta={{ label: "Book Home Nikah Khawan", href: "#providers" }}
          secondaryCta={{ label: "All Islamabad Venues", href: "/traditional-nikah/islamabad" }}
        />

        <AeoSummaryTable
          headingId="islamabad-home-summary"
          eyebrow="Islamabad Home Nikah"
          title="At-Home Nikah & ICT Registration in Islamabad"
          directAnswer="A Home Nikah in Islamabad is conducted inside your sector residence, apartment, or Chak Shahzad farmhouse by an ICT-registered Nikah Khawan. With two adult witnesses and valid CNICs/Passports, the ceremony takes 30–45 minutes and produces an official Nikah Nama ready for NADRA MRC and MoFA attestation."
          rows={[
            { label: "Duration", value: "30–45 minutes at your Islamabad residence" },
            { label: "Languages", value: "Urdu, English & Arabic bilingual Khutbah available" },
            { label: "Authority", value: "Islamabad Capital Territory (ICT) Union Councils" },
            { label: "MoFA Attestation", value: "Ready for NADRA MRC & MoFA Constitution Ave" },
          ]}
        />

        <section id="providers" className="border-t border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Registered Nikah Khawans for Home Ceremonies in Islamabad
            </h2>
            <p className="mt-2 text-sm text-brand-ink-secondary">
              Message on WhatsApp with your Islamabad sector, preferred timing, and language preference.
            </p>
            <div className="mt-8">
              <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-brand-bg" />}>
                <IslamabadHomeProviders />
              </Suspense>
            </div>
          </div>
        </section>

        {/* Home Formats & Checklist */}
        <section className="border-t border-brand-border bg-brand-surface-warm py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Home Nikah Formats Across Islamabad Sectors
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {ISLAMABAD_HOME_FORMATS.map((fmt) => (
                <article key={fmt.title} className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-primary text-brand-accent-light">
                    <Home className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-bold text-brand-ink">{fmt.title}</h3>
                  <p className="mt-1 text-xs font-semibold text-brand-accent-ink">{fmt.guests}</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-brand-ink-secondary">{fmt.detail}</p>
                </article>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs">
                <h3 className="font-serif text-lg font-bold text-brand-ink">What Your Family Prepares</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-brand-ink-secondary">
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Original 18+ CNICs or Passports of bride, groom, and 2 witnesses.</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Seating arrangement in drawing room or garden lawn.</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Agreed Haq Mehr &amp; Columns 13–19 details.</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs">
                <div className="flex items-center gap-2 text-brand-primary">
                  <ShieldCheck className="h-5 w-5" />
                  <h3 className="font-serif text-lg font-bold">What Our Islamabad Nikah Khawan Brings</h3>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-brand-ink-secondary">
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Official 4-part ICT Urdu Nikah Nama &amp; licensed stamp.</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Bilingual Urdu/English Khutbah, Ijab-o-Qubool, and Dua.</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />ICT Union Council entry for NADRA MRC &amp; MoFA attestation.</li>
                </ul>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-brand-border bg-brand-surface p-6 sm:p-7">
              <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-accent-ink">
                    <FileCheck2 className="h-4 w-4" />
                    <span>MoFA &amp; Spouse Visa Readiness</span>
                  </div>
                  <h3 className="mt-2 font-serif text-lg font-bold text-brand-ink">
                    Clean Passport Matching &amp; MoFA Attestation in Islamabad
                  </h3>
                  <p className="mt-1.5 text-sm text-brand-ink-secondary">
                    For families planning overseas spouse visas, our registrars match names to passports and guide you on NADRA MRC and MoFA attestation in Islamabad.
                  </p>
                </div>
                <div className="flex shrink-0 flex-wrap gap-3">
                  <Link href="/resources/mofa-attestation-nikah-nama-nadra-mrc" className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary px-5 py-2.5 text-xs font-semibold text-brand-ink-on-dark hover:bg-brand-primary-hover">
                    <span>MoFA Attestation Guide</span><ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link href="/resources/nadra-mrc-registration-process" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-bg px-5 py-2.5 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                    <span>NADRA MRC Guide</span><ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sectors + Reviews */}
        <section className="border-t border-brand-border bg-brand-bg py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-xl font-bold text-brand-ink sm:text-2xl">
              Islamabad Sectors Covered for Home Nikah
            </h2>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {ISLAMABAD_SECTORS.map((sector) => (
                <span key={sector} className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-1.5 text-xs font-medium text-brand-ink-secondary">
                  <MapPin className="h-3.5 w-3.5 text-brand-accent" />
                  {sector}
                </span>
              ))}
            </div>

            <h2 className="mt-12 font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Islamabad Home Nikah Couple Reviews
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {ISLAMABAD_HOME_REVIEWS.map((rev) => (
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
              Islamabad Home Nikah FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={ISLAMABAD_HOME_FAQS} />
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link href="/traditional-nikah/islamabad/mosque" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-bg px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Masjid Nikah in Islamabad</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/traditional-nikah/islamabad/shadi-hall" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-bg px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Shadi Hall Nikah in Islamabad</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/traditional-nikah/islamabad/registrar-office" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-bg px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Registrar Office in Islamabad</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
