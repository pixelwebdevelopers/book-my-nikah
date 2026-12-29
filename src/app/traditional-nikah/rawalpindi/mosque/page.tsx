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
  title: "Nikah in Masjid in Rawalpindi — Bahria Town, Chaklala & Cantt Qazi",
  description:
    "Book an RCB, CCB, or MCR registered Nikah Khawan & Qazi for Nikah in Masjid in Rawalpindi (Markazi Jamia Masjid, Bahria Town Phases 1–8, DHA, Chaklala Scheme III, Saddar, Satellite Town).",
  path: "/traditional-nikah/rawalpindi/mosque",
  keywords: [
    "Nikah in Masjid in Rawalpindi",
    "Bahria Town Rawalpindi Mosque Nikah",
    "Nikah Khawan for Masjid Rawalpindi",
    "Qazi for Masjid Nikah Rawalpindi",
    "Chaklala Scheme 3 Mosque Nikah",
  ],
});

const RAWALPINDI_MOSQUE_ZONES = [
  {
    zone: "Bahria Town Phases 1–8 & DHA",
    highlights: "Grand sector Jamia Masajid with clean parking & family halls",
    ladiesAccess: "Dedicated ladies' gallery in major phase mosques",
    authority: "Rawalpindi District / Cantonment Registry",
  },
  {
    zone: "Chaklala Scheme III & Askari",
    highlights: "Cantonment residential mosques with calm Asr–Maghrib slots",
    ladiesAccess: "Available on prior coordination or via Wakeel",
    authority: "Chaklala Cantonment Board (CCB)",
  },
  {
    zone: "Saddar, Westridge & Peshawar Road",
    highlights: "Historic Cantt Jamia Masajid near Mall Road & Saddar",
    ladiesAccess: "Typically gents-only; bridal consent via Wakeel",
    authority: "Rawalpindi Cantonment Board (RCB)",
  },
  {
    zone: "Satellite Town, Murree Rd & Markazi Jamia",
    highlights: "Central city mosques including Markazi Jamia Masjid",
    ladiesAccess: "Available in select halls on prior committee notice",
    authority: "Municipal Corporation Rawalpindi (MCR)",
  },
];

const RAWALPINDI_MASJID_REVIEWS = [
  {
    couple: "Zainab & Farhan",
    area: "Bahria Town Phase 7 Mosque, Rawalpindi",
    quote:
      "Very respectful and punctual. Maulana sahib arrived 20 minutes early and kept the Khutbah clear for both elders and younger guests.",
  },
  {
    couple: "Bilal & Nadia",
    area: "Chaklala Scheme III Jamia Masjid",
    quote:
      "Smooth CCB registration and zero last-minute paperwork stress. CNICs were checked on WhatsApp a day before.",
  },
  {
    couple: "Hamza & Ayesha",
    area: "Satellite Town Mosque, Rawalpindi",
    quote:
      "Peaceful Asr-to-Maghrib ceremony. Received stamped Punjab Nikah Nama copies right after Dua.",
  },
];

const RAWALPINDI_MOSQUE_FAQS = [
  {
    question: "Can we bring our own registered Nikah Khawan to a Rawalpindi mosque?",
    answer:
      "Yes. In most mosques across Bahria Town, DHA, Chaklala Scheme III, Saddar, and Satellite Town, families may bring an RCB, CCB, or MCR registered Nikah Khawan after informing the Masjid committee in advance.",
  },
  {
    question: "Which registration authority covers Rawalpindi mosques?",
    answer:
      "Saddar, Westridge, and Peshawar Road register under Rawalpindi Cantonment Board (RCB); Chaklala Scheme III and Airport Road under Chaklala Cantonment Board (CCB); and Satellite Town/Murree Road under Municipal Corporation Rawalpindi (MCR).",
  },
  {
    question: "What is the best time for a Masjid Nikah in Rawalpindi?",
    answer:
      "Post-Jummah (2:00 PM–3:15 PM) and Asr-to-Maghrib windows are ideal because the prayer hall is quiet and family members can gather comfortably.",
  },
  {
    question: "How is the bride's consent taken if the Rawalpindi mosque has no ladies' section?",
    answer:
      "When a mosque is gents-only, the bride's father or appointed Wakeel (along with two adult witnesses) obtains her verbal consent before or during the ceremony, and she signs the Nikah Nama.",
  },
  {
    question: "How long does it take to get a NADRA MRC after a Rawalpindi Masjid Nikah?",
    answer:
      "Once your Nikah Khawan enters the signed Punjab Nikah Nama into the RCB, CCB, or MCR register, the computerized NADRA MRC is typically issued within 3 to 7 working days.",
  },
  {
    question: "What documents are required for a Masjid Nikah in Rawalpindi?",
    answer:
      "Original 18+ CNICs (or Passports/NICOPs) of the bride, groom, and two adult Muslim witnesses, plus agreed Haq Mehr and Columns 13–19 details.",
  },
  {
    question: "Can we book a Nikah Khawan for Bahria Town Phases 1–8 mosques?",
    answer:
      "Yes. Our Rawalpindi Nikah Khawans regularly conduct Masjid Nikah ceremonies across Bahria Town Phases 1–8 and DHA Rawalpindi.",
  },
  {
    question: "Are bilingual Urdu and English Khutbahs available?",
    answer:
      "Yes—mention your language preference on WhatsApp when booking and we will assign a bilingual scholar.",
  },
];

async function RawalpindiMosqueProviders() {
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

export default function RawalpindiMosqueNikahPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Traditional Nikah", path: "/traditional-nikah" },
      { name: "Rawalpindi", path: "/traditional-nikah/rawalpindi" },
      { name: "Masjid / Mosque", path: "/traditional-nikah/rawalpindi/mosque" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Nikah in Masjid in Rawalpindi",
      serviceType: "Mosque Nikah & RCB/CCB/MCR Registration",
      provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
      areaServed: { "@type": "City", name: "Rawalpindi" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: RAWALPINDI_MOSQUE_FAQS.map((f) => ({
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
            { label: "Masjid / Mosque" },
          ]}
          badge="Rawalpindi · Bahria, Cantt & City Masajid"
          title="Nikah in Masjid in Rawalpindi"
          description="Book an RCB, CCB, or MCR registered Nikah Khawan & Qazi for a dignified Masjid Nikah across Bahria Town, DHA, Chaklala Scheme III, Saddar, and Satellite Town."
          imageSrc={VENUE_IMAGES.mosque}
          imageAlt="Sunlit Rawalpindi mosque courtyard prepared for a traditional Masjid Nikah"
          primaryCta={{ label: "Book Rawalpindi Nikah Khawan", href: "#providers" }}
          secondaryCta={{ label: "All Rawalpindi Venues", href: "/traditional-nikah/rawalpindi" }}
        />

        <AeoSummaryTable
          headingId="rawalpindi-mosque-summary"
          eyebrow="Rawalpindi Masjid Nikah"
          title="Masjid Nikah Rules & Authorities in Rawalpindi"
          directAnswer="A Masjid Nikah in Rawalpindi can be conducted at Bahria Town, DHA, Chaklala Scheme III, Saddar, or Satellite Town mosques by a licensed Nikah Khawan. The signed four-part Punjab Nikah Nama is entered in the RCB, CCB, or MCR register for NADRA MRC."
          rows={[
            { label: "Best Windows", value: "Post-Jummah (2–3:15 PM) or Asr–Maghrib" },
            { label: "Authorities", value: "RCB (Saddar/Cantt), CCB (Chaklala), MCR (City)" },
            { label: "Witnesses", value: "2 adult Muslim witnesses with original 18+ CNICs" },
            { label: "NADRA MRC", value: "3–7 working days after register entry" },
          ]}
        />

        <section id="providers" className="border-t border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Registered Nikah Khawans for Masjid Nikah in Rawalpindi
            </h2>
            <p className="mt-2 text-sm text-brand-ink-secondary">
              Message on WhatsApp with your Rawalpindi mosque name, area, and preferred prayer slot.
            </p>
            <div className="mt-8">
              <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-brand-bg" />}>
                <RawalpindiMosqueProviders />
              </Suspense>
            </div>
          </div>
        </section>

        {/* Cantonment vs City Mosques */}
        <section className="border-t border-brand-border bg-brand-surface-warm py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Cantonment &amp; Bahria Mosques vs. City Markazi Masajid
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              <article className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs">
                <div className="flex items-center gap-2 text-brand-primary">
                  <Landmark className="h-5 w-5" />
                  <h3 className="font-serif text-lg font-bold">Bahria Town, DHA &amp; Chaklala Mosques</h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-brand-ink-secondary">
                  Spacious parking, modern prayer halls, and dedicated ladies&apos; sections in major Jamia mosques—registered cleanly via CCB or district Union Councils.
                </p>
              </article>
              <article className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs">
                <div className="flex items-center gap-2 text-brand-primary">
                  <Clock className="h-5 w-5" />
                  <h3 className="font-serif text-lg font-bold">Saddar &amp; Satellite Town Masajid</h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-brand-ink-secondary">
                  Central Rawalpindi access with easy Asr-to-Maghrib scheduling and direct RCB or MCR Union Council entry.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Zones Table + Checklist */}
        <section className="border-t border-brand-border bg-brand-bg py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Rawalpindi Mosque Zones &amp; Registration Authorities
            </h2>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-brand-border bg-brand-surface shadow-xs">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-brand-border bg-brand-surface-warm text-xs uppercase tracking-wider text-brand-ink-secondary">
                    <th className="px-5 py-3.5 font-semibold">Rawalpindi Zone</th>
                    <th className="px-5 py-3.5 font-semibold">Mosque Highlights</th>
                    <th className="px-5 py-3.5 font-semibold">Ladies Seating</th>
                    <th className="px-5 py-3.5 font-semibold">Authority</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {RAWALPINDI_MOSQUE_ZONES.map((row) => (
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
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Prior slot confirmation with the Rawalpindi Masjid committee.</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Original 18+ CNICs of couple and two adult Muslim witnesses.</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Agreed Haq Mehr &amp; Columns 13–19 details.</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs">
                <div className="flex items-center gap-2 text-brand-primary">
                  <ShieldCheck className="h-5 w-5" />
                  <h3 className="font-serif text-lg font-bold">What Our Rawalpindi Nikah Khawan Handles</h3>
                </div>
                <ul className="mt-4 space-y-2 text-sm text-brand-ink-secondary">
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Official 4-part Punjab Urdu Nikah Nama &amp; licensed stamp.</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Urdu/English Khutbah, Ijab-o-Qubool, and Dua.</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />RCB, CCB, or MCR register entry for NADRA MRC.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Reviews */}
        <section className="border-t border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Rawalpindi Masjid Nikah Reviews
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {RAWALPINDI_MASJID_REVIEWS.map((rev) => (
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
              Rawalpindi Masjid Nikah FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={RAWALPINDI_MOSQUE_FAQS} />
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link href="/traditional-nikah/rawalpindi/shadi-hall" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Shadi Hall Nikah in Rawalpindi</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/traditional-nikah/rawalpindi/home" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Nikah at Home in Rawalpindi</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/traditional-nikah/rawalpindi/registrar-office" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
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
