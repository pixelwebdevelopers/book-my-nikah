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
  title: "Nikah at Home in Multan — Book Registered Nikah Khawan & Qazi",
  description:
    "Book an MCB or MCM registered Nikah Khawan & Qazi for a private Nikah at home in Multan (Multan Cantt, Gulgasht, Model Town, Bosan Road, Shah Rukn-e-Alam, DHA Multan, Wapda Town) with official registration.",
  path: "/traditional-nikah/multan/home",
  keywords: [
    "Nikah at Home in Multan",
    "Nikah Khawan for Home Nikah Multan",
    "Home Nikah Qazi Gulgasht Multan",
    "Multan Cantt Home Nikah",
    "DHA Multan Home Nikah Khawan",
  ],
});

const MULTAN_HOME_FORMATS = [
  {
    title: "Multan Cantt & Officers Colony Homes",
    guests: "20–60 family guests",
    detail: "Quiet drawing-room or garden-lawn setups in Cantt and Askari with direct MCB registration.",
  },
  {
    title: "Gulgasht, Model Town & Bosan Road",
    guests: "15–50 guests",
    detail: "Traditional family lounge ceremonies where elders review Haq Mehr and Columns 13–19 calmly before signing.",
  },
  {
    title: "DHA Multan, Buch Villas & Wapda Town",
    guests: "25–80 guests",
    detail: "Modern villa and lawn ceremonies with easy parking and bilingual Urdu/English Khutbah option.",
  },
];

const MULTAN_AREAS = [
  "Multan Cantt",
  "Gulgasht Colony",
  "Model Town",
  "Bosan Road",
  "DHA Multan",
  "Buch Executive Villas",
  "Wapda Town Multan",
  "Shah Rukn-e-Alam Colony",
  "New Multan",
  "Officers Colony",
  "Abdali Road",
  "Mumtazabad",
];

const MULTAN_HOME_REVIEWS = [
  {
    couple: "Salman & Maryam",
    area: "Model Town, Multan",
    quote:
      "Clean, straightforward experience at our home. No hidden charges and proper Punjab Nikah Nama registration.",
  },
  {
    couple: "Omer & Kinza",
    area: "Multan Cantt, Multan",
    quote:
      "Maulana sahib arrived on time, explained every clause respectfully, and guided us on MCB NADRA MRC.",
  },
  {
    couple: "Bilal & Sadia",
    area: "Gulgasht Colony, Multan",
    quote:
      "Pre-checking CNICs on WhatsApp made the home ceremony effortless for both families.",
  },
];

const MULTAN_HOME_FAQS = [
  {
    question: "Can a registered Nikah Khawan visit our home in Multan?",
    answer:
      "Yes. Our MCB and MCM registered Nikah Khawans travel across Multan Cantt, Gulgasht, Model Town, Bosan Road, Shah Rukn-e-Alam, New Multan, DHA Multan, and Wapda Town.",
  },
  {
    question: "How many witnesses are required for a Home Nikah in Multan?",
    answer:
      "Two adult Muslim witnesses with original 18+ CNICs must be present alongside the bride and groom (or Wakeel).",
  },
  {
    question: "Is a Home Nikah in Multan valid for NADRA MRC and visas?",
    answer:
      "Yes. It produces the official 4-part Punjab Urdu Nikah Nama entered in MCB or MCM Union Council registers for NADRA MRC and MoFA attestation.",
  },
  {
    question: "How long does a Home Nikah ceremony take?",
    answer:
      "With CNICs pre-verified on WhatsApp, the Khutbah, Ijab-o-Qubool, signatures, and Dua take 30 to 45 minutes.",
  },
  {
    question: "Can we pre-check Haq Mehr and Columns 13–19 before the home visit?",
    answer:
      "Yes. Share your CNICs and Columns 13–19 preferences on WhatsApp beforehand so we prepare a clean draft.",
  },
  {
    question: "Which authority registers Home Nikah in Multan?",
    answer:
      "Multan Cantt registers under Multan Cantonment Board (MCB), while city neighborhoods register under Metropolitan Corporation Multan (MCM) Union Councils.",
  },
  {
    question: "Do you offer bilingual Urdu and English Khutbahs?",
    answer:
      "Yes—mention your language preference on WhatsApp when booking.",
  },
  {
    question: "Can we book a same-day or weekend Home Nikah in Multan?",
    answer:
      "Yes, subject to slot availability—message on WhatsApp with your area and preferred time.",
  },
];

async function MultanHomeProviders() {
  const providers = await getProvidersByService("TRADITIONAL_NIKAH", "Multan");
  return (
    <ServiceProvidersList
      providers={providers}
      serviceType="TRADITIONAL_NIKAH"
      initialCity="Multan"
      hideCityFilter
    />
  );
}

export default function MultanHomeNikahPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Traditional Nikah", path: "/traditional-nikah" },
      { name: "Multan", path: "/traditional-nikah/multan" },
      { name: "Home", path: "/traditional-nikah/multan/home" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Nikah Khawan for Home Nikah in Multan",
      serviceType: "At-Home Nikah & MCB/MCM Registration",
      provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
      areaServed: { "@type": "City", name: "Multan" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: MULTAN_HOME_FAQS.map((f) => ({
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
            { label: "Multan", href: "/traditional-nikah/multan" },
            { label: "Home Nikah" },
          ]}
          badge="Multan · Private Family Home Ceremony"
          title="Nikah Khawan for Home Nikah in Multan"
          description="Book an MCB or MCM registered Nikah Khawan & Qazi for a peaceful Nikah at your Multan home across Multan Cantt, Gulgasht, Model Town, Bosan Road, DHA Multan, and Wapda Town."
          imageSrc={VENUE_IMAGES.home}
          imageAlt="Warm Multan home drawing room arranged for a family Nikah ceremony"
          primaryCta={{ label: "Book Home Nikah Khawan", href: "#providers" }}
          secondaryCta={{ label: "All Multan Venues", href: "/traditional-nikah/multan" }}
        />

        <AeoSummaryTable
          headingId="multan-home-summary"
          eyebrow="Multan Home Nikah"
          title="At-Home Nikah Requirements & Registration in Multan"
          directAnswer="A Home Nikah in Multan is conducted inside your house or lawn by an MCB or MCM registered Nikah Khawan. With two adult witnesses and original 18+ CNICs, the ceremony takes 30–45 minutes and is registered for NADRA MRC."
          rows={[
            { label: "Duration", value: "30–45 minutes at your Multan home" },
            { label: "Witnesses", value: "2 adult Muslim witnesses with original CNICs" },
            { label: "Authorities", value: "Multan Cantonment Board (MCB) or MCM Union Councils" },
            { label: "NADRA MRC", value: "3–7 working days after register entry" },
          ]}
        />

        <section id="providers" className="border-t border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Registered Nikah Khawans for Home Ceremonies in Multan
            </h2>
            <p className="mt-2 text-sm text-brand-ink-secondary">
              Message on WhatsApp with your Multan locality, date, and preferred home timing.
            </p>
            <div className="mt-8">
              <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-brand-bg" />}>
                <MultanHomeProviders />
              </Suspense>
            </div>
          </div>
        </section>

        {/* Home Formats & Checklist */}
        <section className="border-t border-brand-border bg-brand-surface-warm py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Home Nikah Setups Across Multan
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {MULTAN_HOME_FORMATS.map((fmt) => (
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
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Lounge or lawn seating (with optional pardah partition).</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Agreed Haq Mehr &amp; Columns 13–19 details.</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs">
                <div className="flex items-center gap-2 text-brand-primary">
                  <ShieldCheck className="h-5 w-5" />
                  <h3 className="font-serif text-lg font-bold">What Our Multan Nikah Khawan Brings</h3>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-brand-ink-secondary">
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Official 4-part Punjab Urdu Nikah Nama &amp; licensed stamp.</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Urdu/English Khutbah, Ijab-o-Qubool, and family Dua.</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />MCB or MCM Union Council entry for NADRA MRC.</li>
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
              Multan Neighborhoods Covered for Home Nikah
            </h2>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {MULTAN_AREAS.map((area) => (
                <span key={area} className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-1.5 text-xs font-medium text-brand-ink-secondary">
                  <MapPin className="h-3.5 w-3.5 text-brand-accent" />
                  {area}
                </span>
              ))}
            </div>

            <h2 className="mt-12 font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Multan Home Nikah Family Reviews
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {MULTAN_HOME_REVIEWS.map((rev) => (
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
              Multan Home Nikah FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={MULTAN_HOME_FAQS} />
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link href="/traditional-nikah/multan/mosque" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-bg px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Masjid Nikah in Multan</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/traditional-nikah/multan/shadi-hall" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-bg px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Shadi Hall Nikah in Multan</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/traditional-nikah/multan/registrar-office" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-bg px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Registrar Office in Multan</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
