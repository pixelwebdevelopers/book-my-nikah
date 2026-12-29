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
  title: "Nikah at Home in Lahore — Book Registered Nikah Khawan & Qazi",
  description:
    "Book a registered Nikah Khawan & Qazi for a private Nikah at home in Lahore (DHA Phases 1–8, Gulberg, Model Town, Johar Town, Bahria Town, Cantt) with official MCL or LCB Nikah Nama registration.",
  path: "/traditional-nikah/lahore/home",
  keywords: [
    "Nikah at Home in Lahore",
    "Nikah Khawan for Home Nikah Lahore",
    "Home Nikah Qazi in Lahore",
    "Simple Home Nikah Lahore",
    "DHA Lahore Home Nikah Khawan",
  ],
});

const LAHORE_HOME_FORMATS = [
  {
    title: "DHA & Cantt Bungalow Lawns",
    guests: "30–100 guests",
    detail: "Ideal for daytime garden setups in DHA Phases 1–8, Cavalry Ground, and Lahore Cantt with floral pardah partition and clear seating.",
  },
  {
    title: "Gulberg & Askari Apartments",
    guests: "10–25 close family",
    detail: "Quiet, dignified drawing-room ceremonies for high-rise apartments and townhouses with minimal setup and zero noise disturbance.",
  },
  {
    title: "Model Town, Johar Town & Bahria Homes",
    guests: "15–50 guests",
    detail: "Traditional lounge setup where elders and witnesses sit comfortably while the Nikah Nama is reviewed line-by-line.",
  },
];

const LAHORE_RESIDENTIAL_AREAS = [
  "DHA Phases 1–8",
  "Gulberg I, II & III",
  "Model Town",
  "Garden Town",
  "Johar Town",
  "Wapda Town",
  "Bahria Town & Lake City",
  "Lahore Cantt & Askari",
  "Cavalry Ground",
  "Faisal Town",
  "Valencia & Sui Gas",
  "Iqbal Town",
];

const LAHORE_HOME_REVIEWS = [
  {
    couple: "Hamza & Mahnoor",
    area: "DHA Phase 5, Lahore",
    quote:
      "We needed a licensed Nikah Khawan at our DHA Phase 5 home on short notice. Everything was arranged on one WhatsApp message and the Nikah Nama was handed over properly stamped.",
  },
  {
    couple: "Saad & Fatima",
    area: "Model Town, Lahore",
    quote:
      "My parents wanted both Urdu and English translation during our home Nikah. Qari sahib explained every clause calmly and made both families feel comfortable.",
  },
  {
    couple: "Amina & Omar",
    area: "Bahria Town, Lahore",
    quote:
      "Having a quiet home ceremony let us check Haq Mehr and Columns 13–19 properly without any stage rush.",
  },
];

const LAHORE_HOME_FAQS = [
  {
    question: "Can a registered Nikah Khawan come to our home in Lahore?",
    answer:
      "Yes. Our Union Council and Cantonment Board registered Nikah Khawans conduct at-home ceremonies across DHA Phases 1–8, Gulberg, Model Town, Johar Town, Cantt, Bahria Town, and surrounding Lahore sectors.",
  },
  {
    question: "How many people are needed for a legal Home Nikah in Lahore?",
    answer:
      "Islamically and legally under MFLO 1961, only the bride, groom (or Wakeel), and two adult Muslim witnesses with original 18+ CNICs are required.",
  },
  {
    question: "Do we need to arrange anything special at home before the Nikah Khawan arrives?",
    answer:
      "Just keep original CNICs of the couple and two witnesses ready, a quiet seating area (or separate partition if preferred), and your agreed Haq Mehr and Columns 13–19 details.",
  },
  {
    question: "Is a Home Nikah in Lahore valid for NADRA MRC and foreign spouse visas?",
    answer:
      "Yes. Our Nikah Khawan issues the exact same official 4-part Punjab Urdu Nikah Nama and enters it into your MCL, LCB, or Walton Cantonment register for NADRA MRC and MoFA attestation.",
  },
  {
    question: "Can we pre-check the Punjab Nikah Nama columns before signing at home?",
    answer:
      "Yes. You can share CNIC photos and Haq Mehr / Columns 13–19 preferences on WhatsApp beforehand so we prepare a clean draft for your family to review.",
  },
  {
    question: "How long does a Home Nikah ceremony take?",
    answer:
      "Typically 30 to 45 minutes including document verification, Khutbah, Ijab-o-Qubool, signatures, and Dua.",
  },
  {
    question: "Do you provide bilingual Urdu and English Khutbah for Home Nikah in Lahore?",
    answer:
      "Yes. Let us know when booking on WhatsApp if your family prefers an Urdu + English explanation during the ceremony.",
  },
  {
    question: "Can we book a Home Nikah in Lahore on the same day or weekend?",
    answer:
      "Subject to slot availability, same-day and weekend home visits are available across Lahore—message on WhatsApp with your area and preferred time.",
  },
];

async function LahoreHomeProviders() {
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

export default function LahoreHomeNikahPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Traditional Nikah", path: "/traditional-nikah" },
      { name: "Lahore", path: "/traditional-nikah/lahore" },
      { name: "Home", path: "/traditional-nikah/lahore/home" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Nikah Khawan for Home Nikah in Lahore",
      serviceType: "At-Home Nikah & Union Council Registration",
      provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
      areaServed: { "@type": "City", name: "Lahore" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: LAHORE_HOME_FAQS.map((f) => ({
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
            { label: "Home Nikah" },
          ]}
          badge="Lahore · Private Family Home Ceremony"
          title="Nikah Khawan for Home Nikah in Lahore"
          description="Book a registered Nikah Khawan & Qazi for a peaceful Nikah at your Lahore home, lawn, or apartment across DHA, Gulberg, Model Town, Johar Town, Cantt, and Bahria Town."
          imageSrc={VENUE_IMAGES.home}
          imageAlt="Warm Lahore home drawing room decorated for an intimate family Nikah"
          primaryCta={{ label: "Book Home Nikah Khawan", href: "#providers" }}
          secondaryCta={{ label: "All Lahore Venues", href: "/traditional-nikah/lahore" }}
        />

        <AeoSummaryTable
          headingId="lahore-home-summary"
          eyebrow="Lahore Home Nikah"
          title="At-Home Nikah Requirements & Registration in Lahore"
          directAnswer="A Home Nikah in Lahore is conducted inside your house, lawn, or apartment by an MCL, LCB, or Walton Cantt licensed Nikah Khawan. With two adult witnesses and original 18+ CNICs, the ceremony takes 30–45 minutes and produces an official Punjab Nikah Nama eligible for NADRA MRC."
          rows={[
            { label: "Ceremony Time", value: "30–45 minutes at your home or lawn" },
            { label: "Witnesses", value: "2 adult Muslim witnesses with original CNICs" },
            { label: "Registration", value: "MCL Union Council, LCB, or Walton Cantonment" },
            { label: "NADRA MRC", value: "Eligible immediately after register entry (3–7 days)" },
          ]}
        />

        <section id="providers" className="border-t border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Registered Nikah Khawans for Home Ceremonies in Lahore
            </h2>
            <p className="mt-2 text-sm text-brand-ink-secondary">
              Message on WhatsApp with your Lahore locality, date, and preferred time for home visit availability.
            </p>
            <div className="mt-8">
              <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-brand-bg" />}>
                <LahoreHomeProviders />
              </Suspense>
            </div>
          </div>
        </section>

        {/* Home Formats + Family vs Registrar Checklist */}
        <section className="border-t border-brand-border bg-brand-surface-warm py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Home Nikah Setups Across Lahore Neighborhoods
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {LAHORE_HOME_FORMATS.map((fmt) => (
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
                <h3 className="font-serif text-lg font-bold text-brand-ink">What Your Family Prepares at Home</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-brand-ink-secondary">
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Original 18+ CNICs of bride, groom, and two adult Muslim witnesses.</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Clean seating / pardah partition if families prefer separate seating.</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Agreed Haq Mehr and Columns 13–19 details ready for verification.</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs">
                <div className="flex items-center gap-2 text-brand-primary">
                  <ShieldCheck className="h-5 w-5" />
                  <h3 className="font-serif text-lg font-bold">What Our Lahore Nikah Khawan Brings</h3>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-brand-ink-secondary">
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Official 4-part Punjab Urdu Nikah Nama booklet &amp; official stamp.</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Calm Urdu/English Khutbah, Ijab-o-Qubool, and family Dua.</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />MCL, LCB, or Walton Cantt register entry for NADRA MRC.</li>
                </ul>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-brand-border bg-brand-surface p-6 sm:p-7">
              <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-accent-ink">
                    <FileCheck2 className="h-4 w-4" />
                    <span>Punjab Nikah Nama Guidance</span>
                  </div>
                  <h3 className="mt-2 font-serif text-lg font-bold text-brand-ink">
                    Review Haq Mehr &amp; Columns 13–19 Before Signing
                  </h3>
                  <p className="mt-1.5 text-sm text-brand-ink-secondary">
                    Home ceremonies make it easy for both families to review Punjab&apos;s mandatory columns calmly before signing.
                  </p>
                </div>
                <div className="flex shrink-0 flex-wrap gap-3">
                  <Link href="/resources/haq-mehr-types-and-legal-rights-pakistan" className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary px-5 py-2.5 text-xs font-semibold text-brand-ink-on-dark hover:bg-brand-primary-hover">
                    <span>Haq Mehr Guide</span><ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link href="/resources/nikah-nama-columns-13-to-19-guide" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-bg px-5 py-2.5 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                    <span>Columns 13–19</span><ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Residential Areas + Reviews */}
        <section className="border-t border-brand-border bg-brand-bg py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-xl font-bold text-brand-ink sm:text-2xl">
              Lahore Neighborhoods Covered for Home Visits
            </h2>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {LAHORE_RESIDENTIAL_AREAS.map((area) => (
                <span key={area} className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-1.5 text-xs font-medium text-brand-ink-secondary">
                  <MapPin className="h-3.5 w-3.5 text-brand-accent" />
                  {area}
                </span>
              ))}
            </div>

            <h2 className="mt-12 font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Lahore Home Nikah Family Reviews
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {LAHORE_HOME_REVIEWS.map((rev) => (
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
              Lahore Home Nikah FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={LAHORE_HOME_FAQS} />
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link href="/traditional-nikah/lahore/mosque" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-bg px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Masjid Nikah in Lahore</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/traditional-nikah/lahore/shadi-hall" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-bg px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Shadi Hall Nikah in Lahore</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/traditional-nikah/lahore/registrar-office" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-bg px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Registrar Office in Lahore</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
