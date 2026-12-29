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
  title: "Nikah in Masjid in Islamabad — Shah Faisal Mosque & Sector Markaz Qazi",
  description:
    "Book an ICT Union Council registered Nikah Khawan & Qazi for Nikah in Masjid in Islamabad (Shah Faisal Mosque E-8, F-6, F-7, F-8, F-10, E-11, DHA & Bahria Enclave) with MoFA-ready registration.",
  path: "/traditional-nikah/islamabad/mosque",
  keywords: [
    "Nikah in Masjid in Islamabad",
    "Faisal Mosque Nikah booking",
    "Shah Faisal Mosque Islamabad Nikah Khawan",
    "Qazi for Masjid Nikah Islamabad",
    "Sector F-7 F-10 Mosque Nikah Islamabad",
  ],
});

const ISLAMABAD_MOSQUE_ZONES = [
  {
    zone: "Shah Faisal Mosque (Sector E-8)",
    highlights: "Iconic Margalla-backdrop courtyard & designated Nikah coordination",
    ladiesAccess: "Dedicated ladies' prayer gallery & courtyard access",
    authority: "ICT Union Council / CDA Sector Registry",
  },
  {
    zone: "F-6, F-7 & F-8 Markaz Masajid",
    highlights: "Central Jinnah Super, Super Market & F-8 Markaz mosques",
    ladiesAccess: "Available in main Jamia mosques on prior notice",
    authority: "ICT Urban Union Council",
  },
  {
    zone: "F-10, F-11, G-10 & E-11 Masajid",
    highlights: "Spacious parking, calm residential sector mosques",
    ladiesAccess: "Separate hall or Wakeel representation",
    authority: "ICT Union Council",
  },
  {
    zone: "DHA Islamabad & Bahria Enclave",
    highlights: "Modern sector Jamia Masajid with clean family halls",
    ladiesAccess: "Dedicated ladies' section in central Jamia mosques",
    authority: "ICT / Rawalpindi-Islamabad UC Registry",
  },
];

const ISLAMABAD_MASJID_REVIEWS = [
  {
    couple: "Daniyal & Ayesha",
    area: "Shah Faisal Mosque, Islamabad",
    quote:
      "Holding our Nikah at Faisal Mosque was a dream. Our Nikah Khawan arrived early, explained the bilingual Khutbah clearly for our overseas relatives, and completed the ICT Nikah Nama smoothly.",
  },
  {
    couple: "Kamran & Hira",
    area: "F-7 Markaz Jamia Masjid, Islamabad",
    quote:
      "Calm Asr-to-Maghrib ceremony. Everything was pre-verified via WhatsApp so our family didn't face a single paperwork delay.",
  },
  {
    couple: "Saad & Zainab",
    area: "E-11 Sector Mosque, Islamabad",
    quote:
      "Needed MoFA-ready documentation urgently after the masjid Nikah—our registrar guided us through the ICT Union Council entry in 3 days.",
  },
];

const ISLAMABAD_MOSQUE_FAQS = [
  {
    question: "How do we book a Nikah Khawan for Shah Faisal Mosque in Islamabad?",
    answer:
      "Confirm your preferred morning or Asr slot with the Faisal Mosque administration/Dawah office first, then message our Islamabad Nikah Khawan on WhatsApp with your date and CNICs so your ICT Nikah Nama is prepared beforehand.",
  },
  {
    question: "Which registration authority issues the Nikah Nama for Islamabad mosques?",
    answer:
      "Mosques in Islamabad sectors (E-8, F-6, F-7, F-8, F-10, F-11, G-9, G-11, E-11) fall under Islamabad Capital Territory (ICT) Union Councils for official registration and NADRA MRC issuance.",
  },
  {
    question: "Can overseas Pakistanis or diplomatic families request an English + Urdu Khutbah?",
    answer:
      "Yes. Many families in Islamabad host international guests—our bilingual Nikah Khawans deliver the Khutbah and key vows in both Urdu and English.",
  },
  {
    question: "What is the best time for a Masjid Nikah in Islamabad?",
    answer:
      "Morning slots (10:00 AM–12:00 PM) and Asr-to-Maghrib windows offer calm halls, Margalla natural light, and easy parking at Faisal Mosque and sector Markaz mosques.",
  },
  {
    question: "Can foreign nationals marry in an Islamabad mosque?",
    answer:
      "Yes. Foreign nationals provide their valid passport, Pakistani visa/POC, and any required marital-status documents, which our Islamabad Nikah Khawan records accurately for MoFA attestation.",
  },
  {
    question: "Are ladies allowed inside Islamabad mosques for the Nikah ceremony?",
    answer:
      "Faisal Mosque and major sector Jamia mosques provide dedicated ladies' prayer areas. For smaller gents-only mosques, the bride's consent is represented via her father or appointed Wakeel with two witnesses.",
  },
  {
    question: "How soon after an Islamabad Masjid Nikah can we get NADRA MRC and MoFA attestation?",
    answer:
      "Once entered in the ICT Union Council register, your NADRA MRC is typically issued in 3 to 5 working days, after which it can be attested at the Ministry of Foreign Affairs (MoFA) in Constitution Avenue, Islamabad.",
  },
  {
    question: "What documents must we bring to the mosque?",
    answer:
      "Bring original 18+ CNICs (or Passports/NICOPs) of the bride, groom, and two adult Muslim witnesses, plus agreed Haq Mehr and Columns 13–19 details.",
  },
];

async function IslamabadMosqueProviders() {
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

export default function IslamabadMosqueNikahPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Traditional Nikah", path: "/traditional-nikah" },
      { name: "Islamabad", path: "/traditional-nikah/islamabad" },
      { name: "Masjid / Mosque", path: "/traditional-nikah/islamabad/mosque" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Nikah in Masjid in Islamabad",
      serviceType: "Mosque Nikah & ICT Registration",
      provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
      areaServed: { "@type": "City", name: "Islamabad" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: ISLAMABAD_MOSQUE_FAQS.map((f) => ({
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
            { label: "Masjid / Mosque" },
          ]}
          badge="Islamabad · Shah Faisal Mosque & Sector Masajid"
          title="Nikah in Masjid in Islamabad"
          description="Book an ICT registered Nikah Khawan & Qazi for a dignified Masjid Nikah at Shah Faisal Mosque (E-8) or sector mosques across F-6, F-7, F-8, F-10, E-11, DHA, and Bahria Enclave."
          imageSrc={VENUE_IMAGES.mosque}
          imageAlt="Sunlit Islamabad mosque courtyard prepared for a traditional Masjid Nikah"
          primaryCta={{ label: "Book Islamabad Nikah Khawan", href: "#providers" }}
          secondaryCta={{ label: "All Islamabad Venues", href: "/traditional-nikah/islamabad" }}
        />

        <AeoSummaryTable
          headingId="islamabad-mosque-summary"
          eyebrow="Islamabad Masjid Nikah"
          title="Faisal Mosque & Sector Masjid Nikah Rules in Islamabad"
          directAnswer="A Masjid Nikah in Islamabad can be performed at Shah Faisal Mosque (with prior administration approval) or any F/G/E-sector mosque by an ICT-registered Nikah Khawan. The signed Nikah Nama is entered in the ICT Union Council register, ready for NADRA MRC and MoFA attestation in Islamabad."
          rows={[
            { label: "Key Mosques", value: "Shah Faisal Mosque (E-8), F-6/F-7/F-10 Markaz Masajid" },
            { label: "Best Windows", value: "10:00 AM–12:00 PM, Post-Jummah, or Asr–Maghrib" },
            { label: "Registration Body", value: "Islamabad Capital Territory (ICT) Union Councils" },
            { label: "MoFA Readiness", value: "Yes — formatted for MoFA Constitution Ave attestation" },
          ]}
        />

        <section id="providers" className="border-t border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Registered Nikah Khawans for Masjid Nikah in Islamabad
            </h2>
            <p className="mt-2 text-sm text-brand-ink-secondary">
              Message on WhatsApp with your Islamabad sector, mosque name, and preferred prayer slot.
            </p>
            <div className="mt-8">
              <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-brand-bg" />}>
                <IslamabadMosqueProviders />
              </Suspense>
            </div>
          </div>
        </section>

        {/* Faisal Mosque vs Sector Markaz Mosques */}
        <section className="border-t border-brand-border bg-brand-surface-warm py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Shah Faisal Mosque vs. Sector Markaz Masajid
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              <article className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs">
                <div className="flex items-center gap-2 text-brand-primary">
                  <Landmark className="h-5 w-5" />
                  <h3 className="font-serif text-lg font-bold">Shah Faisal Mosque (E-8)</h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-brand-ink-secondary">
                  Requires prior coordination with the mosque administration, offers scenic Margalla Hills courtyard views, and suits morning or pre-Asr family ceremonies with dedicated ladies&apos; access.
                </p>
              </article>
              <article className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs">
                <div className="flex items-center gap-2 text-brand-primary">
                  <Clock className="h-5 w-5" />
                  <h3 className="font-serif text-lg font-bold">F-6, F-7, F-10 &amp; E-11 Sector Masajid</h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-brand-ink-secondary">
                  Quick neighborhood scheduling, convenient Markaz parking, and seamless ICT Union Council registration for families living in central Islamabad sectors, DHA, or Bahria Enclave.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Islamabad Mosque Zones Table + Checklist */}
        <section className="border-t border-brand-border bg-brand-bg py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Islamabad Mosque Zones &amp; ICT Registration Table
            </h2>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-brand-border bg-brand-surface shadow-xs">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-brand-border bg-brand-surface-warm text-xs uppercase tracking-wider text-brand-ink-secondary">
                    <th className="px-5 py-3.5 font-semibold">Islamabad Zone</th>
                    <th className="px-5 py-3.5 font-semibold">Highlights</th>
                    <th className="px-5 py-3.5 font-semibold">Ladies Seating</th>
                    <th className="px-5 py-3.5 font-semibold">Authority</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {ISLAMABAD_MOSQUE_ZONES.map((row) => (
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

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs">
                <h3 className="font-serif text-lg font-bold text-brand-ink">What Your Family Arranges</h3>
                <ul className="mt-4 space-y-2 text-sm text-brand-ink-secondary">
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Prior slot confirmation with Faisal Mosque or sector Masjid committee.</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Original CNICs / Passports of couple and two adult Muslim witnesses.</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Haq Mehr and Columns 13–19 preferences finalized beforehand.</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs">
                <div className="flex items-center gap-2 text-brand-primary">
                  <ShieldCheck className="h-5 w-5" />
                  <h3 className="font-serif text-lg font-bold">What Our Islamabad Nikah Khawan Handles</h3>
                </div>
                <ul className="mt-4 space-y-2 text-sm text-brand-ink-secondary">
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Official 4-part ICT Urdu Nikah Nama &amp; licensed registrar stamp.</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Bilingual Urdu/English Khutbah, Ijab-o-Qubool, and Dua.</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />ICT Union Council entry for NADRA MRC &amp; MoFA attestation.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Reviews */}
        <section className="border-t border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Islamabad Masjid Nikah Couple Reviews
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {ISLAMABAD_MASJID_REVIEWS.map((rev) => (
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
              Islamabad Masjid Nikah FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={ISLAMABAD_MOSQUE_FAQS} />
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link href="/traditional-nikah/islamabad/shadi-hall" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Shadi Hall Nikah in Islamabad</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/traditional-nikah/islamabad/home" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Nikah at Home in Islamabad</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/traditional-nikah/islamabad/registrar-office" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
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
