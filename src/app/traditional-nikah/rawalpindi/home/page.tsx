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
  title: "Nikah at Home in Rawalpindi — Book Registered Nikah Khawan & Qazi",
  description:
    "Book an RCB, CCB, or MCR registered Nikah Khawan & Qazi for a private Nikah at home in Rawalpindi (Bahria Town, DHA, Chaklala Scheme III, Saddar, Satellite Town, Askari) with official registration.",
  path: "/traditional-nikah/rawalpindi/home",
  keywords: [
    "Nikah at Home in Rawalpindi",
    "Nikah Khawan for Home Nikah Rawalpindi",
    "Home Nikah Qazi Bahria Town Rawalpindi",
    "Chaklala Scheme 3 Home Nikah",
    "Satellite Town Home Nikah Khawan",
  ],
});

const RAWALPINDI_HOME_FORMATS = [
  {
    title: "Bahria Town & DHA Villas",
    guests: "25–80 family guests",
    detail: "Spacious lounge or front-lawn setups across Bahria Phases 1–8 and DHA Phases 1–5 with floral pardah partition and clear seating.",
  },
  {
    title: "Chaklala Scheme III & Askari Residences",
    guests: "15–45 guests",
    detail: "Cantonment-area home ceremonies with quiet drawing-room seating and CCB / RCB registration.",
  },
  {
    title: "Satellite Town, Sadiqabad & Saddar Homes",
    guests: "10–40 close family",
    detail: "Intimate family ceremonies where elders review Haq Mehr and Columns 13–19 calmly before signing.",
  },
];

const RAWALPINDI_AREAS = [
  "Bahria Town Phases 1–8",
  "DHA Phases 1–5",
  "Chaklala Scheme III",
  "Askari 1–14",
  "Saddar & Peshawar Road",
  "Satellite Town",
  "Gulzar-e-Quaid",
  "Westridge",
  "Lalazar & Morgah",
  "Shamsabad & Commercial Market",
  "Sadiqabad",
  "Adiala Road",
];

const RAWALPINDI_HOME_REVIEWS = [
  {
    couple: "Zainab & Farhan",
    area: "Bahria Town Phase 4, Rawalpindi",
    quote:
      "Maulana sahib arrived 20 minutes early at our Bahria Town home, explained every clause respectfully, and completed the Nikah Nama cleanly.",
  },
  {
    couple: "Fawad & Iqra",
    area: "Chaklala Scheme III, Rawalpindi",
    quote:
      "Our relatives joined calmly from home, and our CCB registration & NADRA MRC were sorted within days.",
  },
  {
    couple: "Omer & Sana",
    area: "Satellite Town, Rawalpindi",
    quote:
      "Transparent charges, polite scholar, and zero last-minute surprises.",
  },
];

const RAWALPINDI_HOME_FAQS = [
  {
    question: "Can a registered Nikah Khawan visit our home in Rawalpindi?",
    answer:
      "Yes. Our RCB, CCB, and MCR registered Nikah Khawans conduct home Nikah ceremonies across Bahria Town, DHA, Chaklala Scheme III, Askari, Saddar, Satellite Town, and Gulzar-e-Quaid.",
  },
  {
    question: "How many people are legally required for a Home Nikah in Rawalpindi?",
    answer:
      "Under Islamic Shariah and MFLO 1961, only the bride, groom (or Wakeel), and two adult Muslim witnesses with original 18+ CNICs are required.",
  },
  {
    question: "Which registration authority handles Home Nikah in Rawalpindi?",
    answer:
      "Depending on your neighborhood, your Nikah Nama is entered into Rawalpindi Cantonment Board (RCB), Chaklala Cantonment Board (CCB), Municipal Corporation Rawalpindi (MCR), or Bahria/DHA district Union Councils.",
  },
  {
    question: "How long does a Home Nikah ceremony take?",
    answer:
      "With CNICs pre-verified on WhatsApp, the ceremony, signing, and Dua take 30 to 45 minutes.",
  },
  {
    question: "Can we pre-check Haq Mehr and Columns 13–19 before the home visit?",
    answer:
      "Yes. Share your CNICs and Haq Mehr / Columns 13–19 preferences on WhatsApp beforehand so we prepare a clean draft for your family to review.",
  },
  {
    question: "Is a Home Nikah in Rawalpindi valid for NADRA MRC and overseas visas?",
    answer:
      "Yes. It produces the exact same official 4-part Punjab Urdu Nikah Nama entered in RCB, CCB, or MCR for NADRA MRC and MoFA attestation.",
  },
  {
    question: "Do you offer bilingual Urdu and English Khutbahs?",
    answer:
      "Yes—mention your language preference on WhatsApp when booking.",
  },
  {
    question: "Can we book a weekend or same-day Home Nikah in Rawalpindi?",
    answer:
      "Yes, subject to slot availability—message on WhatsApp with your Rawalpindi area and preferred time.",
  },
];

async function RawalpindiHomeProviders() {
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

export default function RawalpindiHomeNikahPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Traditional Nikah", path: "/traditional-nikah" },
      { name: "Rawalpindi", path: "/traditional-nikah/rawalpindi" },
      { name: "Home", path: "/traditional-nikah/rawalpindi/home" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Nikah Khawan for Home Nikah in Rawalpindi",
      serviceType: "At-Home Nikah & RCB/CCB/MCR Registration",
      provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
      areaServed: { "@type": "City", name: "Rawalpindi" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: RAWALPINDI_HOME_FAQS.map((f) => ({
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
            { label: "Home Nikah" },
          ]}
          badge="Rawalpindi · Private Home & Lawn Ceremony"
          title="Nikah Khawan for Home Nikah in Rawalpindi"
          description="Book an RCB, CCB, or MCR registered Nikah Khawan & Qazi for a peaceful Nikah at your Rawalpindi home across Bahria Town, DHA, Chaklala Scheme III, Askari, Saddar, and Satellite Town."
          imageSrc={VENUE_IMAGES.home}
          imageAlt="Warm Rawalpindi home drawing room arranged for a family Nikah ceremony"
          primaryCta={{ label: "Book Home Nikah Khawan", href: "#providers" }}
          secondaryCta={{ label: "All Rawalpindi Venues", href: "/traditional-nikah/rawalpindi" }}
        />

        <AeoSummaryTable
          headingId="rawalpindi-home-summary"
          eyebrow="Rawalpindi Home Nikah"
          title="At-Home Nikah Requirements & Registration in Rawalpindi"
          directAnswer="A Home Nikah in Rawalpindi is conducted inside your house or lawn by a licensed Nikah Khawan. With two adult witnesses and original 18+ CNICs, the ceremony takes 30–45 minutes and is registered under RCB, CCB, or MCR for NADRA MRC."
          rows={[
            { label: "Duration", value: "30–45 minutes at your Rawalpindi residence" },
            { label: "Witnesses", value: "2 adult Muslim witnesses with original CNICs" },
            { label: "Authorities", value: "RCB, CCB, MCR, or Bahria/DHA District UC" },
            { label: "NADRA MRC", value: "3–7 working days after register entry" },
          ]}
        />

        <section id="providers" className="border-t border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Registered Nikah Khawans for Home Ceremonies in Rawalpindi
            </h2>
            <p className="mt-2 text-sm text-brand-ink-secondary">
              Message on WhatsApp with your Rawalpindi locality, date, and preferred home timing.
            </p>
            <div className="mt-8">
              <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-brand-bg" />}>
                <RawalpindiHomeProviders />
              </Suspense>
            </div>
          </div>
        </section>

        {/* Home Formats & Checklist */}
        <section className="border-t border-brand-border bg-brand-surface-warm py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Home Nikah Setups Across Rawalpindi
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {RAWALPINDI_HOME_FORMATS.map((fmt) => (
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
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Original 18+ CNICs of bride, groom, and two adult witnesses.</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Comfortable lounge or lawn seating (with optional pardah).</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Agreed Haq Mehr &amp; Columns 13–19 details.</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs">
                <div className="flex items-center gap-2 text-brand-primary">
                  <ShieldCheck className="h-5 w-5" />
                  <h3 className="font-serif text-lg font-bold">What Our Rawalpindi Nikah Khawan Brings</h3>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-brand-ink-secondary">
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Official 4-part Punjab Urdu Nikah Nama &amp; licensed stamp.</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Urdu/English Khutbah, Ijab-o-Qubool, and family Dua.</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />RCB, CCB, or MCR register entry for NADRA MRC.</li>
                </ul>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-brand-border bg-brand-surface p-6 sm:p-7">
              <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-accent-ink">
                    <FileCheck2 className="h-4 w-4" />
                    <span>Punjab Nikah Nama Checklist</span>
                  </div>
                  <h3 className="mt-2 font-serif text-lg font-bold text-brand-ink">
                    Review Haq Mehr &amp; Columns 13–19 Before Signing
                  </h3>
                  <p className="mt-1.5 text-sm text-brand-ink-secondary">
                    Take a few minutes beforehand to finalize Haq Mehr and Columns 13–19 so your Nikah Nama is error-free.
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

        {/* Areas + Reviews */}
        <section className="border-t border-brand-border bg-brand-bg py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-xl font-bold text-brand-ink sm:text-2xl">
              Rawalpindi Neighborhoods Covered for Home Nikah
            </h2>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {RAWALPINDI_AREAS.map((area) => (
                <span key={area} className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-1.5 text-xs font-medium text-brand-ink-secondary">
                  <MapPin className="h-3.5 w-3.5 text-brand-accent" />
                  {area}
                </span>
              ))}
            </div>

            <h2 className="mt-12 font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Rawalpindi Home Nikah Family Reviews
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {RAWALPINDI_HOME_REVIEWS.map((rev) => (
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
              Rawalpindi Home Nikah FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={RAWALPINDI_HOME_FAQS} />
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link href="/traditional-nikah/rawalpindi/mosque" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-bg px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Masjid Nikah in Rawalpindi</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/traditional-nikah/rawalpindi/shadi-hall" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-bg px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Shadi Hall Nikah in Rawalpindi</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/traditional-nikah/rawalpindi/registrar-office" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-bg px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Registrar Office in Rawalpindi</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
