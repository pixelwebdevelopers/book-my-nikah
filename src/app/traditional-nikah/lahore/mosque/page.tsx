import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, Landmark, ShieldCheck } from "lucide-react";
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
  title: "Nikah in Masjid in Lahore — Badshahi Mosque, DHA & Qazi Service",
  description:
    "Book a registered Nikah Khawan & Qazi for Nikah in Masjid in Lahore (Badshahi Mosque, Grand Jamia Mosque Bahria Town, DHA, Model Town, Gulberg) with official MCL or LCB Nikah Nama registration.",
  path: "/traditional-nikah/lahore/mosque",
  keywords: [
    "Nikah in Masjid in Lahore",
    "Badshahi Mosque Nikah booking",
    "Grand Jamia Mosque Bahria Town Lahore Nikah",
    "Nikah Khawan for Masjid Lahore",
    "Qazi for Masjid Nikah Lahore",
    "Masjid Nikah fees Lahore",
  ],
});

const LAHORE_MOSQUE_ZONES = [
  {
    zone: "Badshahi Mosque & Walled City",
    highlights: "Historic Mughal courtyard, Auqaf permission & daytime slots",
    ladiesAccess: "Dedicated ladies waiting / courtyard area available",
    authority: "Metropolitan Corporation Lahore (MCL) UC",
  },
  {
    zone: "Grand Jamia Mosque (Bahria Town)",
    highlights: "Pakistan's grand modern masjid, advance committee booking",
    ladiesAccess: "Separate women's prayer gallery & courtyard access",
    authority: "Bahria / Lahore District Union Council",
  },
  {
    zone: "DHA Phases 1–8 Sector Mosques",
    highlights: "Phase 3 Z-Block, Phase 5, Phase 6 & Phase 8 Jamia Masajid",
    ladiesAccess: "Available in main sector mosques; Wakeel option otherwise",
    authority: "Lahore Cantonment Board (LCB) / Walton Cantt",
  },
  {
    zone: "Model Town, Gulberg & Johar Town",
    highlights: "Model Town C-Block, Liberty/Main Market & G1 Market Masajid",
    ladiesAccess: "Available on prior coordination with Masjid administration",
    authority: "MCL Union Council",
  },
];

const LAHORE_MASJID_REVIEWS = [
  {
    couple: "Bilal & Ayesha",
    area: "Badshahi Mosque, Lahore",
    quote:
      "We wanted a simple morning Nikah at Badshahi Mosque. Our Nikah Khawan met us on time, handled the Auqaf/committee coordination smoothly, and handed over stamped Nikah Nama copies right after Dua.",
  },
  {
    couple: "Usman & Mahnoor",
    area: "DHA Phase 6 Jamia Masjid",
    quote:
      "Clean, peaceful Asr-to-Maghrib ceremony. CNICs and Haq Mehr were verified a day before on WhatsApp, so everything at the masjid took less than 35 minutes.",
  },
  {
    couple: "Hamza & Hira",
    area: "Grand Jamia Mosque, Bahria Town",
    quote:
      "Very punctual and respectful. Our relatives from abroad appreciated the Urdu and English explanation of the Khutbah and quick Union Council registration.",
  },
];

const LAHORE_MOSQUE_FAQS = [
  {
    question: "How do I book a Nikah Khawan for Badshahi Mosque in Lahore?",
    answer:
      "First confirm your preferred morning or Asr slot with the Badshahi Mosque Auqaf office, then contact our Lahore Nikah Khawan on WhatsApp with your date and CNIC copies so the official Punjab Nikah Nama is prepared beforehand.",
  },
  {
    question: "Can we hold a Nikah at Grand Jamia Mosque Bahria Town Lahore?",
    answer:
      "Yes. Grand Jamia Mosque Bahria Town allows Nikah ceremonies with prior Masjid administration approval. Our registered Lahore Nikah Khawan coordinates with your family and brings the official Nikah Nama booklet.",
  },
  {
    question: "Which registration authority covers DHA and Cantt mosques in Lahore?",
    answer:
      "Mosques in Lahore Cantt, Cavalry Ground, and DHA Phases 1–8 fall under Lahore Cantonment Board (LCB) or Walton Cantonment Board, while Gulberg, Model Town, Johar Town, and Walled City fall under Metropolitan Corporation Lahore (MCL).",
  },
  {
    question: "What is the best time for a Masjid Nikah in Lahore?",
    answer:
      "Between Asr and Maghrib, or right after Jummah prayers (2:15 PM–3:30 PM), are the most popular windows because the hall is calm and natural light is ideal for family photos.",
  },
  {
    question: "Do Lahore mosques allow the bride to sit inside during the Nikah?",
    answer:
      "Major mosques like Badshahi Mosque, Grand Jamia Mosque Bahria Town, and select DHA sector mosques have dedicated ladies' sections. Where a mosque is gents-only, the bride's father or appointed Wakeel represents her consent with two witnesses.",
  },
  {
    question: "What documents are mandatory for a Masjid Nikah in Lahore?",
    answer:
      "Original valid CNICs (18+) of the bride, groom, and two adult Muslim witnesses, plus agreed Haq Mehr and Columns 13–19 details. Divorced or widowed applicants must bring their Union Council divorce or death certificate.",
  },
  {
    question: "Can we get a NADRA Marriage Certificate after a Masjid Nikah in Lahore?",
    answer:
      "Yes. Once our Nikah Khawan enters your signed Punjab Nikah Nama in the MCL or LCB Union Council register, your computerized NADRA MRC is typically issued within 3 to 7 working days.",
  },
  {
    question: "How much does a Nikah Khawan for a Masjid Nikah in Lahore charge?",
    answer:
      "Charges depend on the mosque location, timing, and whether you only need ceremony solemnization or full Union Council / NADRA MRC follow-up. All fees are shared transparently on WhatsApp before booking.",
  },
];

async function LahoreMosqueProviders() {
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

export default function LahoreMosqueNikahPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Traditional Nikah", path: "/traditional-nikah" },
      { name: "Lahore", path: "/traditional-nikah/lahore" },
      { name: "Masjid / Mosque", path: "/traditional-nikah/lahore/mosque" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Nikah in Masjid in Lahore",
      serviceType: "Mosque Nikah & Nikah Nama Registration",
      provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
      areaServed: { "@type": "City", name: "Lahore" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: LAHORE_MOSQUE_FAQS.map((f) => ({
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
            { label: "Masjid / Mosque" },
          ]}
          badge="Lahore · Badshahi Mosque, DHA & Sector Masajid"
          title="Nikah in Masjid in Lahore"
          description="Book a registered Nikah Khawan & Qazi for a Sunnah Masjid Nikah at Badshahi Mosque, Grand Jamia Mosque Bahria Town, DHA, Model Town, or Gulberg—with official MCL or LCB registration."
          imageSrc={VENUE_IMAGES.mosque}
          imageAlt="Sunlit Lahore mosque courtyard prepared for a traditional Masjid Nikah"
          primaryCta={{ label: "Book Lahore Nikah Khawan", href: "#providers" }}
          secondaryCta={{ label: "All Lahore Venues", href: "/traditional-nikah/lahore" }}
        />

        <AeoSummaryTable
          headingId="lahore-mosque-summary"
          eyebrow="Lahore Masjid Nikah"
          title="Masjid Nikah Rules & Authorities in Lahore"
          directAnswer="A Masjid Nikah in Lahore can be performed at Badshahi Mosque (with Auqaf permission), Grand Jamia Mosque Bahria Town, or any DHA, Model Town, or Gulberg sector mosque by a licensed Nikah Khawan. The signed four-part Punjab Nikah Nama is registered with MCL, LCB, or Walton Cantonment for NADRA MRC."
          rows={[
            { label: "Popular Mosques", value: "Badshahi Mosque, Grand Jamia Bahria, DHA Sector Masajid" },
            { label: "Best Windows", value: "Morning (10 AM–12 PM), Post-Jummah, or Asr–Maghrib" },
            { label: "Registration Bodies", value: "MCL Union Councils, LCB, or Walton Cantonment Board" },
            { label: "Documents", value: "Original 18+ CNICs of couple & 2 adult Muslim witnesses" },
          ]}
        />

        <section id="providers" className="border-t border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Registered Nikah Khawans for Masjid Nikah in Lahore
            </h2>
            <p className="mt-2 text-sm text-brand-ink-secondary">
              Contact our Lahore Nikah Khawan on WhatsApp to confirm your mosque, prayer timing, and Punjab Nikah Nama preparation.
            </p>
            <div className="mt-8">
              <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-brand-bg" />}>
                <LahoreMosqueProviders />
              </Suspense>
            </div>
          </div>
        </section>

        {/* Badshahi Mosque vs Neighborhood Mosques */}
        <section className="border-t border-brand-border bg-brand-surface-warm py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Badshahi Mosque vs. DHA &amp; Bahria Town Mosques
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              <article className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs">
                <div className="flex items-center gap-2 text-brand-primary">
                  <Landmark className="h-5 w-5" />
                  <h3 className="font-serif text-lg font-bold">Badshahi Mosque &amp; Walled City</h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-brand-ink-secondary">
                  Requires prior Auqaf/mosque administration coordination and works best for morning or pre-Asr ceremonies (avoiding Friday rush). Ideal for classic courtyard photography and intimate 15–50 guest gatherings.
                </p>
              </article>
              <article className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs">
                <div className="flex items-center gap-2 text-brand-primary">
                  <Clock className="h-5 w-5" />
                  <h3 className="font-serif text-lg font-bold">DHA, Model Town &amp; Bahria Masajid</h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-brand-ink-secondary">
                  Easier parking, air-conditioned halls, and quick post-Jummah or Asr-to-Maghrib scheduling near residential blocks—registered directly under LCB, Walton Cantt, or MCL Union Councils.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Lahore Mosque Zones Table */}
        <section className="border-t border-brand-border bg-brand-bg py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Lahore Mosque Zones &amp; Registration Authorities
            </h2>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-brand-border bg-brand-surface shadow-xs">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-brand-border bg-brand-surface-warm text-xs uppercase tracking-wider text-brand-ink-secondary">
                    <th className="px-5 py-3.5 font-semibold">Lahore Zone</th>
                    <th className="px-5 py-3.5 font-semibold">Mosque Highlights</th>
                    <th className="px-5 py-3.5 font-semibold">Ladies Access</th>
                    <th className="px-5 py-3.5 font-semibold">Authority</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {LAHORE_MOSQUE_ZONES.map((row) => (
                    <tr key={row.zone}>
                      <td className="px-5 py-4 font-semibold text-brand-ink">{row.zone}</td>
                      <td className="px-5 py-4 text-brand-ink-secondary">{row.highlights}</td>
                      <td className="px-5 py-4 text-brand-ink-secondary">{row.ladiesAccess}</td>
                      <td className="px-5 py-4 font-medium text-brand-primary">{row.authority}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Dual Checklist */}
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs">
                <h3 className="font-serif text-lg font-bold text-brand-ink">What Your Family Prepares</h3>
                <ul className="mt-4 space-y-2 text-sm text-brand-ink-secondary">
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Masjid committee / Auqaf slot confirmation for your date.</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Original 18+ CNICs of bride, groom, and 2 adult witnesses.</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Agreed Haq Mehr &amp; Punjab Nikah Nama Columns 13–19 decisions.</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs">
                <div className="flex items-center gap-2 text-brand-primary">
                  <ShieldCheck className="h-5 w-5" />
                  <h3 className="font-serif text-lg font-bold">What Our Lahore Nikah Khawan Handles</h3>
                </div>
                <ul className="mt-4 space-y-2 text-sm text-brand-ink-secondary">
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Official 4-part Punjab Urdu Nikah Nama &amp; licensed stamp.</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Urdu/English Khutbah, Ijab-o-Qubool, and family Dua.</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />MCL, LCB, or Walton Cantt register entry for NADRA MRC.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Lahore Mosque Reviews */}
        <section className="border-t border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Recent Lahore Masjid Nikah Feedback
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {LAHORE_MASJID_REVIEWS.map((rev) => (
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
              Lahore Masjid Nikah FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={LAHORE_MOSQUE_FAQS} />
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link href="/traditional-nikah/lahore/shadi-hall" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Shadi Hall Nikah in Lahore</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/traditional-nikah/lahore/home" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Nikah at Home in Lahore</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/traditional-nikah/lahore/registrar-office" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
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
