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
  title: "Nikah in Masjid in Multan — Cantt, Gulgasht & DHA Multan Qazi",
  description:
    "Book an MCB or MCM Union Council registered Nikah Khawan & Qazi for Nikah in Masjid in Multan (Shahi Eidgah, Multan Cantt, Gulgasht Colony, Model Town, Bosan Road, DHA Multan).",
  path: "/traditional-nikah/multan/mosque",
  keywords: [
    "Nikah in Masjid in Multan",
    "Nikah Khawan for Masjid Multan",
    "Qazi for Masjid Nikah Multan",
    "Multan Cantt Mosque Nikah",
    "Gulgasht Bosan Road Masjid Nikah Multan",
  ],
});

const MULTAN_MOSQUE_ZONES = [
  {
    zone: "Multan Cantt & Abdali Road",
    highlights: "Historic Cantt Jamia Masajid with shaded courtyards & parking",
    ladiesAccess: "Available in select Cantt Jamia halls or via Wakeel",
    authority: "Multan Cantonment Board (MCB)",
  },
  {
    zone: "Gulgasht Colony, Model Town & Bosan Road",
    highlights: "Central residential Jamia mosques & Eidgah-vicinity masajid",
    ladiesAccess: "Typically gents-only; bridal consent via Wakeel",
    authority: "Metropolitan Corporation Multan (MCM) UC",
  },
  {
    zone: "Shahi Eidgah & Old City Masajid",
    highlights: "Heritage Multan prayer halls with calm daytime slots",
    ladiesAccess: "Separate waiting area on prior coordination",
    authority: "MCM Central Union Council",
  },
  {
    zone: "DHA Multan, Buch Villas & Wapda Town",
    highlights: "Modern air-conditioned society Jamia mosques",
    ladiesAccess: "Dedicated ladies' prayer gallery in main society mosques",
    authority: "Multan District / Society UC",
  },
];

const MULTAN_MASJID_REVIEWS = [
  {
    couple: "Salman & Maryam",
    area: "Multan Cantt Jamia Masjid",
    quote:
      "Clean, straightforward experience. No hidden charges—the fee discussed on WhatsApp was exact and MCB registration went smoothly.",
  },
  {
    couple: "Omer & Kinza",
    area: "Gulgasht Colony Mosque, Multan",
    quote:
      "Maulana sahib arrived before Asr, verified CNICs calmly, and handed over stamped Punjab Nikah Nama copies right after Dua.",
  },
  {
    couple: "Hamza & Ayesha",
    area: "DHA Multan Sector Mosque",
    quote:
      "Peaceful ceremony with clear Urdu and Saraiki/English guidance for elders and guests.",
  },
];

const MULTAN_MOSQUE_FAQS = [
  {
    question: "Can we bring our own registered Nikah Khawan to a Multan mosque?",
    answer:
      "Yes. In most mosques across Multan Cantt, Gulgasht, Model Town, Bosan Road, and DHA Multan, families may bring an MCB or MCM registered Nikah Khawan after informing the Masjid committee.",
  },
  {
    question: "Which authority registers Masjid Nikah ceremonies in Multan?",
    answer:
      "Multan Cantt and Askari areas register under Multan Cantonment Board (MCB), while Gulgasht, Model Town, Shah Rukn-e-Alam, and New Multan register under Metropolitan Corporation Multan (MCM) Union Councils.",
  },
  {
    question: "What is the best time for a Masjid Nikah in Multan?",
    answer:
      "Due to Multan's warm weather for much of the year, post-Jummah (in air-conditioned halls), late Asr-to-Maghrib, or post-Maghrib windows are the most comfortable for families.",
  },
  {
    question: "How is the bride's consent taken if the Multan mosque has no ladies' section?",
    answer:
      "Her father or appointed Wakeel (with two adult witnesses) obtains her consent at home or in a private room, and she signs the Punjab Nikah Nama.",
  },
  {
    question: "What documents are required for a Masjid Nikah in Multan?",
    answer:
      "Original 18+ CNICs (or Passports/NICOPs) of the bride, groom, and two adult Muslim witnesses, plus agreed Haq Mehr and Columns 13–19 details.",
  },
  {
    question: "How long does NADRA MRC issuance take in Multan?",
    answer:
      "Once entered in the MCB or MCM Union Council register, your computerized NADRA MRC is typically issued within 3 to 7 working days.",
  },
  {
    question: "Do your Nikah Khawans cover DHA Multan, Buch Villas, and Wapda Town?",
    answer:
      "Yes. Our Multan Nikah Khawans cover all city, Cantt, and Bosan Road / DHA Multan sectors.",
  },
  {
    question: "Can we request a bilingual Urdu/English or Saraiki-friendly Nikah Khawan?",
    answer:
      "Yes—mention your language preference on WhatsApp when booking.",
  },
];

async function MultanMosqueProviders() {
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

export default function MultanMosqueNikahPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Traditional Nikah", path: "/traditional-nikah" },
      { name: "Multan", path: "/traditional-nikah/multan" },
      { name: "Masjid / Mosque", path: "/traditional-nikah/multan/mosque" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Nikah in Masjid in Multan",
      serviceType: "Mosque Nikah & MCB/MCM Registration",
      provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
      areaServed: { "@type": "City", name: "Multan" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: MULTAN_MOSQUE_FAQS.map((f) => ({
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
            { label: "Masjid / Mosque" },
          ]}
          badge="Multan · Cantt, Gulgasht & DHA Masajid"
          title="Nikah in Masjid in Multan"
          description="Book an MCB or MCM Union Council registered Nikah Khawan & Qazi for a dignified Masjid Nikah across Multan Cantt, Gulgasht Colony, Model Town, Bosan Road, and DHA Multan."
          imageSrc={VENUE_IMAGES.mosque}
          imageAlt="Sunlit Multan mosque courtyard prepared for a traditional Masjid Nikah"
          primaryCta={{ label: "Book Multan Nikah Khawan", href: "#providers" }}
          secondaryCta={{ label: "All Multan Venues", href: "/traditional-nikah/multan" }}
        />

        <AeoSummaryTable
          headingId="multan-mosque-summary"
          eyebrow="Multan Masjid Nikah"
          title="Masjid Nikah Rules & Authorities in Multan"
          directAnswer="A Masjid Nikah in Multan can be conducted at Multan Cantt, Gulgasht, Model Town, Shahi Eidgah, or DHA Multan mosques by a licensed Nikah Khawan. The signed Punjab Nikah Nama is entered in the MCB or MCM Union Council register for NADRA MRC."
          rows={[
            { label: "Best Windows", value: "Post-Jummah, Asr–Maghrib, or Post-Maghrib" },
            { label: "Authorities", value: "Multan Cantonment Board (MCB) or MCM Union Councils" },
            { label: "Witnesses", value: "2 adult Muslim witnesses with original 18+ CNICs" },
            { label: "NADRA MRC", value: "3–7 working days after register entry" },
          ]}
        />

        <section id="providers" className="border-t border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Registered Nikah Khawans for Masjid Nikah in Multan
            </h2>
            <p className="mt-2 text-sm text-brand-ink-secondary">
              Message on WhatsApp with your Multan mosque name, area, and preferred prayer slot.
            </p>
            <div className="mt-8">
              <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-brand-bg" />}>
                <MultanMosqueProviders />
              </Suspense>
            </div>
          </div>
        </section>

        {/* Cantt vs City Mosques */}
        <section className="border-t border-brand-border bg-brand-surface-warm py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Multan Cantt &amp; DHA Mosques vs. Gulgasht &amp; City Masajid
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              <article className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs">
                <div className="flex items-center gap-2 text-brand-primary">
                  <Landmark className="h-5 w-5" />
                  <h3 className="font-serif text-lg font-bold">Multan Cantt, DHA &amp; Wapda Town</h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-brand-ink-secondary">
                  Air-conditioned prayer halls, easy car parking, and dedicated ladies&apos; galleries in major society mosques—registered via MCB or district Union Councils.
                </p>
              </article>
              <article className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs">
                <div className="flex items-center gap-2 text-brand-primary">
                  <Clock className="h-5 w-5" />
                  <h3 className="font-serif text-lg font-bold">Gulgasht, Model Town &amp; Shahi Eidgah</h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-brand-ink-secondary">
                  Central Multan mosques with serene heritage ambiance and quick MCM Union Council registration.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Zones Table + Checklist */}
        <section className="border-t border-brand-border bg-brand-bg py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Multan Mosque Zones &amp; Registration Authorities
            </h2>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-brand-border bg-brand-surface shadow-xs">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-brand-border bg-brand-surface-warm text-xs uppercase tracking-wider text-brand-ink-secondary">
                    <th className="px-5 py-3.5 font-semibold">Multan Zone</th>
                    <th className="px-5 py-3.5 font-semibold">Mosque Highlights</th>
                    <th className="px-5 py-3.5 font-semibold">Ladies Access</th>
                    <th className="px-5 py-3.5 font-semibold">Authority</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {MULTAN_MOSQUE_ZONES.map((row) => (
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
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Prior slot confirmation with the Multan Masjid committee.</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Original 18+ CNICs of couple and two adult witnesses.</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Agreed Haq Mehr &amp; Columns 13–19 details.</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs">
                <div className="flex items-center gap-2 text-brand-primary">
                  <ShieldCheck className="h-5 w-5" />
                  <h3 className="font-serif text-lg font-bold">What Our Multan Nikah Khawan Handles</h3>
                </div>
                <ul className="mt-4 space-y-2 text-sm text-brand-ink-secondary">
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Official 4-part Punjab Urdu Nikah Nama &amp; licensed stamp.</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Urdu/English Khutbah, Ijab-o-Qubool, and Dua.</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />MCB or MCM Union Council entry for NADRA MRC.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Reviews */}
        <section className="border-t border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Multan Masjid Nikah Reviews
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {MULTAN_MASJID_REVIEWS.map((rev) => (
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
              Multan Masjid Nikah FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={MULTAN_MOSQUE_FAQS} />
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link href="/traditional-nikah/multan/shadi-hall" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Shadi Hall Nikah in Multan</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/traditional-nikah/multan/home" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Nikah at Home in Multan</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/traditional-nikah/multan/registrar-office" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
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
