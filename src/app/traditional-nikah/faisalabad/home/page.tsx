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
  title: "Nikah at Home in Faisalabad — Book Registered Nikah Khawan & Qazi",
  description:
    "Book an MCF-registered Nikah Khawan & Qazi for a private Nikah at home in Faisalabad (D Ground, Peoples Colony, Madina Town, Civil Lines, Canal Road, Eden Valley, Wapda City) with official registration.",
  path: "/traditional-nikah/faisalabad/home",
  keywords: [
    "Nikah at Home in Faisalabad",
    "Nikah Khawan for Home Nikah Faisalabad",
    "Home Nikah Qazi Peoples Colony Faisalabad",
    "Madina Town Home Nikah Faisalabad",
    "Simple Home Nikah Faisalabad",
  ],
});

const FAISALABAD_HOME_FORMATS = [
  {
    title: "Peoples Colony & D Ground Homes",
    guests: "20–60 family guests",
    detail: "Traditional drawing-room or courtyard setups with floral pardah partition and calm document verification.",
  },
  {
    title: "Canal Road, Eden Valley & Wapda City",
    guests: "25–80 guests",
    detail: "Spacious modern society lawns and lounges with smooth parking and bilingual Urdu/English Khutbah option.",
  },
  {
    title: "Madina Town, Civil Lines & Millat Town",
    guests: "10–40 close family",
    detail: "Intimate family gatherings where elders review Haq Mehr and Columns 13–19 comfortably before signing.",
  },
];

const FAISALABAD_AREAS = [
  "D Ground",
  "Peoples Colony No. 1 & 2",
  "Madina Town",
  "Susan Road",
  "Civil Lines",
  "Canal Road",
  "Eden Valley",
  "Wapda City",
  "FDA City",
  "Millat Town",
  "Samanabad",
  "Batala Colony",
];

const FAISALABAD_HOME_REVIEWS = [
  {
    couple: "Taimoor & Ayesha",
    area: "Peoples Colony, Faisalabad",
    quote:
      "Booked directly on WhatsApp in ten minutes. Our Nikah Khawan arrived on time and explained every column cleanly.",
  },
  {
    couple: "Hamza & Maryam",
    area: "Madina Town, Faisalabad",
    quote:
      "Peaceful home Nikah with elders present. Transparent fee and quick MCF Union Council entry.",
  },
  {
    couple: "Saad & Hira",
    area: "Eden Valley, Faisalabad",
    quote:
      "Needed bilingual Khutbah for overseas family—everything went smoothly and our NADRA MRC arrived in 5 days.",
  },
];

const FAISALABAD_HOME_FAQS = [
  {
    question: "Can a registered Nikah Khawan visit our home in Faisalabad?",
    answer:
      "Yes. Our MCF-registered Nikah Khawans travel across D Ground, Peoples Colony, Madina Town, Civil Lines, Canal Road, Eden Valley, Wapda City, and Millat Town.",
  },
  {
    question: "How many witnesses are required for a Home Nikah in Faisalabad?",
    answer:
      "Two adult Muslim witnesses with original 18+ CNICs must be present alongside the bride and groom (or Wakeel).",
  },
  {
    question: "Is a Home Nikah in Faisalabad valid for NADRA MRC and visas?",
    answer:
      "Yes. It produces the official 4-part Punjab Urdu Nikah Nama entered in your Faisalabad Union Council register for NADRA MRC and MoFA attestation.",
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
    question: "Which authority registers Home Nikah in Faisalabad?",
    answer:
      "City localities register under Municipal Corporation Faisalabad (MCF) Union Councils, while outer schemes register under District Council Faisalabad.",
  },
  {
    question: "Do you offer bilingual Urdu and English Khutbahs?",
    answer:
      "Yes—mention your language preference on WhatsApp when booking.",
  },
  {
    question: "Can we book a same-day or weekend Home Nikah in Faisalabad?",
    answer:
      "Yes, subject to slot availability—message on WhatsApp with your area and preferred time.",
  },
];

async function FaisalabadHomeProviders() {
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

export default function FaisalabadHomeNikahPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Traditional Nikah", path: "/traditional-nikah" },
      { name: "Faisalabad", path: "/traditional-nikah/faisalabad" },
      { name: "Home", path: "/traditional-nikah/faisalabad/home" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Nikah Khawan for Home Nikah in Faisalabad",
      serviceType: "At-Home Nikah & MCF Registration",
      provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
      areaServed: { "@type": "City", name: "Faisalabad" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAISALABAD_HOME_FAQS.map((f) => ({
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
            { label: "Home Nikah" },
          ]}
          badge="Faisalabad · Private Family Home Ceremony"
          title="Nikah Khawan for Home Nikah in Faisalabad"
          description="Book an MCF-registered Nikah Khawan & Qazi for a peaceful Nikah at your Faisalabad home across D Ground, Peoples Colony, Madina Town, Civil Lines, Canal Road, and Wapda City."
          imageSrc={VENUE_IMAGES.home}
          imageAlt="Warm Faisalabad home drawing room arranged for a family Nikah ceremony"
          primaryCta={{ label: "Book Home Nikah Khawan", href: "#providers" }}
          secondaryCta={{ label: "All Faisalabad Venues", href: "/traditional-nikah/faisalabad" }}
        />

        <AeoSummaryTable
          headingId="faisalabad-home-summary"
          eyebrow="Faisalabad Home Nikah"
          title="At-Home Nikah Requirements & Registration in Faisalabad"
          directAnswer="A Home Nikah in Faisalabad is conducted inside your house or lawn by an MCF-registered Nikah Khawan. With two adult witnesses and original 18+ CNICs, the ceremony takes 30–45 minutes and is registered in your Faisalabad Union Council for NADRA MRC."
          rows={[
            { label: "Duration", value: "30–45 minutes at your Faisalabad home" },
            { label: "Witnesses", value: "2 adult Muslim witnesses with original CNICs" },
            { label: "Authority", value: "Municipal Corporation Faisalabad (MCF) / District UC" },
            { label: "NADRA MRC", value: "3–7 working days after register entry" },
          ]}
        />

        <section id="providers" className="border-t border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Registered Nikah Khawans for Home Ceremonies in Faisalabad
            </h2>
            <p className="mt-2 text-sm text-brand-ink-secondary">
              Message on WhatsApp with your Faisalabad locality, date, and preferred home timing.
            </p>
            <div className="mt-8">
              <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-brand-bg" />}>
                <FaisalabadHomeProviders />
              </Suspense>
            </div>
          </div>
        </section>

        {/* Home Formats & Checklist */}
        <section className="border-t border-brand-border bg-brand-surface-warm py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Home Nikah Setups Across Faisalabad
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {FAISALABAD_HOME_FORMATS.map((fmt) => (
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
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Lounge or courtyard seating (with optional pardah).</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Agreed Haq Mehr &amp; Columns 13–19 details.</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs">
                <div className="flex items-center gap-2 text-brand-primary">
                  <ShieldCheck className="h-5 w-5" />
                  <h3 className="font-serif text-lg font-bold">What Our Faisalabad Nikah Khawan Brings</h3>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-brand-ink-secondary">
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Official 4-part Punjab Urdu Nikah Nama &amp; licensed stamp.</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Urdu/English Khutbah, Ijab-o-Qubool, and family Dua.</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />MCF / District Union Council entry for NADRA MRC.</li>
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
              Faisalabad Neighborhoods Covered for Home Nikah
            </h2>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {FAISALABAD_AREAS.map((area) => (
                <span key={area} className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-1.5 text-xs font-medium text-brand-ink-secondary">
                  <MapPin className="h-3.5 w-3.5 text-brand-accent" />
                  {area}
                </span>
              ))}
            </div>

            <h2 className="mt-12 font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Faisalabad Home Nikah Family Reviews
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {FAISALABAD_HOME_REVIEWS.map((rev) => (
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
              Faisalabad Home Nikah FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={FAISALABAD_HOME_FAQS} />
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link href="/traditional-nikah/faisalabad/mosque" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-bg px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Masjid Nikah in Faisalabad</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/traditional-nikah/faisalabad/shadi-hall" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-bg px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Shadi Hall Nikah in Faisalabad</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/traditional-nikah/faisalabad/registrar-office" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-bg px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Registrar Office in Faisalabad</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
