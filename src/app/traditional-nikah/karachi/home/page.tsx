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
  title: "Nikah at Home in Karachi — Book Registered Nikah Khawan",
  description:
    "Book a registered Nikah Khawan for a private Nikah at home in Karachi (DHA, Clifton, PECHS, Bahadurabad, Gulshan-e-Iqbal, North Nazimabad) with complete Union Council & CBC Nikah Nama registration.",
  path: "/traditional-nikah/karachi/home",
  keywords: [
    "Nikah at Home in Karachi",
    "Nikah Khawan for Home Nikah Karachi",
    "Home Nikah Qazi Karachi",
    "Simple Home Nikah Karachi",
    "DHA Clifton Home Nikah Khawan",
  ],
});

const HOME_SETTINGS = [
  {
    type: "Clifton & DHA Apartments",
    idealFor: "10–25 close family members",
    guidance: "Share tower gate-pass / visitor parking details beforehand. Our Nikah Khawan conducts a quiet drawing-room ceremony without disturbing neighbors.",
  },
  {
    type: "PECHS, DHA & KDA Bungalows",
    idealFor: "25–80 guests in lounge or lawn",
    guidance: "Supports separate gents and ladies seating or a floral pardah partition, with clear audio for both families during Ijab-o-Qubool.",
  },
  {
    type: "Afternoon / Sunset Terrace Nikah",
    idealFor: "Intimate daytime ceremonies",
    guidance: "Popular in Gulshan, Bahadurabad, and Defence View—allows calm daytime photography and same-day document signing.",
  },
];

const HOME_NEIGHBORHOODS = [
  "DHA Phases 1–8",
  "Clifton Blocks 1–9",
  "PECHS Blocks 2 & 6",
  "Bahadurabad",
  "Gulshan-e-Iqbal",
  "Gulistan-e-Jauhar",
  "North Nazimabad",
  "Federal B Area",
  "Defence View",
  "Malir Cantt",
];

const HOME_FAQS = [
  {
    question: "Can a registered Nikah Khawan or Qazi come to our apartment or home in Karachi?",
    answer:
      "Yes. Our registered Karachi Nikah Khawans travel directly to apartments, townhouses, and bungalows across DHA, Clifton, PECHS, Gulshan, North Nazimabad, and Malir Cantt.",
  },
  {
    question: "How many guests or witnesses are legally required for a Home Nikah in Karachi?",
    answer:
      "Legally and Islamically, you only need the bride, groom (or Wakeel), and two adult Muslim witnesses with original 18+ CNICs—making small 10-person home ceremonies completely valid.",
  },
  {
    question: "Can we review Haq Mehr and Nikah Nama Columns 13–19 before the home visit?",
    answer:
      "Yes. Sending CNIC copies and your agreed Haq Mehr / Columns 13–19 terms on WhatsApp beforehand ensures the Nikah Nama is filled cleanly with zero last-minute pressure.",
  },
  {
    question: "Is a Home Nikah in Karachi registered the same way as a Shadi Hall Nikah?",
    answer:
      "Yes. Whether conducted at home or in a marquee, the same official 4-part Urdu Nikah Nama is signed and entered into your Karachi TMC Union Council or Cantonment Board register.",
  },
  {
    question: "Can our Nikah Khawan recite the Khutbah and Dua in both Urdu and English?",
    answer:
      "Yes. Mention your language preference when booking on WhatsApp and we will assign a bilingual Karachi Nikah Khawan.",
  },
  {
    question: "How long does a Home Nikah ceremony usually take?",
    answer:
      "With documents pre-checked, the Khutbah, Ijab-o-Qubool, signatures, and Dua take roughly 30 to 45 minutes.",
  },
  {
    question: "Which registration authority handles Home Nikah in DHA and Clifton Karachi?",
    answer:
      "DHA Phases 1–8 and Clifton Cantonment areas register under Clifton Cantonment Board (CBC), while PECHS, Gulshan, and North Nazimabad register under their respective Karachi TMC Union Councils.",
  },
  {
    question: "Can we book a same-day or weekend Home Nikah in Karachi?",
    answer:
      "Yes, subject to slot availability—message on WhatsApp with your Karachi locality and preferred timing.",
  },
];

const KARACHI_HOME_REVIEWS = [
  {
    couple: "Bilal & Sadia",
    area: "Clifton Block 4, Karachi",
    quote:
      "We wanted a quiet, dignified apartment Nikah with 15 family members. Our Nikah Khawan arrived on time and explained every column clearly.",
  },
  {
    couple: "Kamran & Areeba",
    area: "Gulshan-e-Iqbal, Karachi",
    quote:
      "Direct WhatsApp booking, transparent fee, and properly stamped TMC-ready documents.",
  },
  {
    couple: "Usman & Mahnoor",
    area: "DHA Phase 6, Karachi",
    quote:
      "Reviewed Haq Mehr and Columns 13–19 calmly before signing—CBC registration took only 5 days.",
  },
];

async function KarachiHomeProviders() {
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

export default function KarachiHomeNikahPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Traditional Nikah", path: "/traditional-nikah" },
      { name: "Karachi", path: "/traditional-nikah/karachi" },
      { name: "Home", path: "/traditional-nikah/karachi/home" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Nikah Khawan for Home Nikah in Karachi",
      serviceType: "Home Nikah Ceremony & Registration",
      provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
      areaServed: { "@type": "City", name: "Karachi" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: HOME_FAQS.map((f) => ({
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
            { label: "Home Nikah" },
          ]}
          badge="Karachi · Private Family Ceremony"
          title="Nikah Khawan for Home Nikah in Karachi"
          description="Book a Union Council or CBC registered Nikah Khawan for an intimate, dignified Nikah at your home or apartment anywhere in Karachi—with full legal Nikah Nama registration."
          imageSrc={VENUE_IMAGES.home}
          imageAlt="Warm Karachi home drawing room arranged for a family Nikah ceremony"
          primaryCta={{ label: "Book Home Nikah Khawan", href: "#providers" }}
          secondaryCta={{ label: "All Karachi Venues", href: "/traditional-nikah/karachi" }}
        />

        <AeoSummaryTable
          headingId="karachi-home-summary"
          eyebrow="Karachi Home Nikah"
          title="At-Home Nikah Requirements in Karachi"
          directAnswer="A Home Nikah in Karachi is conducted inside your apartment, bungalow, or family lounge by a registered Nikah Khawan. Both spouses must be 18+ under Sindh law with original CNICs and two adult witnesses, and the signed Nikah Nama is entered into the local TMC or Cantonment Board register."
          rows={[
            { label: "Duration", value: "30–45 minutes (with pre-checked CNICs)" },
            { label: "Minimum Age (Sindh)", value: "18+ years for bride and groom" },
            { label: "Witnesses", value: "2 adult Muslim witnesses with original CNICs" },
            { label: "Registration", value: "Karachi TMC Union Council or CBC / FCB / MCB" },
          ]}
        />

        <section id="providers" className="border-t border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Registered Nikah Khawans for Home Ceremonies in Karachi
            </h2>
            <p className="mt-2 text-sm text-brand-ink-secondary">
              Contact our Karachi Nikah Khawan on WhatsApp with your area and preferred home timing.
            </p>
            <div className="mt-8">
              <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-brand-bg" />}>
                <KarachiHomeProviders />
              </Suspense>
            </div>
          </div>
        </section>

        {/* Home Setup Formats */}
        <section className="border-t border-brand-border bg-brand-surface-warm py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Home Nikah Formats Across Karachi Residences
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {HOME_SETTINGS.map((setting) => (
                <article key={setting.type} className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-primary text-brand-accent-light">
                    <Home className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-bold text-brand-ink">{setting.type}</h3>
                  <p className="mt-1 text-xs font-semibold text-brand-accent-ink">{setting.idealFor}</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-brand-ink-secondary">{setting.guidance}</p>
                </article>
              ))}
            </div>

            {/* Family vs Registrar Checklist */}
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs">
                <h3 className="font-serif text-lg font-bold text-brand-ink">What Your Family Prepares at Home</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-brand-ink-secondary">
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Original 18+ CNICs (Sindh law) of bride, groom, and 2 witnesses.</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Lounge seating or pardah partition + apartment gate-pass if needed.</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Agreed Haq Mehr &amp; Columns 13–19 decisions.</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs">
                <div className="flex items-center gap-2 text-brand-primary">
                  <ShieldCheck className="h-5 w-5" />
                  <h3 className="font-serif text-lg font-bold">What Our Karachi Nikah Khawan Brings</h3>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-brand-ink-secondary">
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Official 4-part Urdu Nikah Nama booklet &amp; registered stamp.</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Urdu/English Khutbah, Ijab-o-Qubool, and family Dua.</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />TMC, CBC, FCB, or MCB register entry for NADRA MRC.</li>
                </ul>
              </div>
            </div>

            {/* Paperwork Pre-Check Highlight */}
            <div className="mt-10 rounded-2xl border border-brand-border bg-brand-surface p-6 sm:p-8">
              <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-accent-ink">
                    <FileCheck2 className="h-4 w-4" />
                    <span>Zero-Error Nikah Nama Preparation</span>
                  </div>
                  <h3 className="mt-2 font-serif text-xl font-bold text-brand-ink">
                    Pre-Verify Haq Mehr &amp; Columns 13–19 Before the Ceremony
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-ink-secondary">
                    Home ceremonies give both families calm time to review Haq Mehr (Mu&apos;ajjal vs. Mu&apos;wajjal) and Columns 13–19 before signing—preventing delays later when applying for a NADRA MRC or spouse visa.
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

        {/* Karachi Neighborhoods */}
        <section className="border-t border-brand-border bg-brand-bg py-12 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-xl font-bold text-brand-ink sm:text-2xl">
              Karachi Neighborhoods Covered for Home Nikah
            </h2>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {HOME_NEIGHBORHOODS.map((area) => (
                <span key={area} className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-1.5 text-xs font-medium text-brand-ink-secondary">
                  <MapPin className="h-3.5 w-3.5 text-brand-accent" />
                  {area}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Karachi Home Reviews */}
        <section className="border-t border-brand-border bg-brand-surface-warm py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Karachi Home Nikah Couple Reviews
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {KARACHI_HOME_REVIEWS.map((rev) => (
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
              Karachi Home Nikah FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={HOME_FAQS} />
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link href="/traditional-nikah/karachi/mosque" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-bg px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Masjid Nikah in Karachi</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/traditional-nikah/karachi/shadi-hall" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-bg px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Shadi Hall Nikah in Karachi</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/traditional-nikah/karachi/registrar-office" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-bg px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Registrar Office in Karachi</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
