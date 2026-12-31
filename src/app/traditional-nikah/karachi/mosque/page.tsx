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
  title: "Nikah in Masjid in Karachi — Nikah Khawan, Rules & Registration",
  description:
    "Book a registered Nikah Khawan for a Masjid Nikah in Karachi (Masjid-e-Tooba DHA, Bait-ul-Mukarram Gulshan, Memon Masjid, Clifton, North Nazimabad) with official TMC or CBC Nikah Nama registration.",
  path: "/traditional-nikah/karachi/mosque",
  keywords: [
    "Nikah in Masjid in Karachi",
    "Mosque Nikah Karachi",
    "Nikah Khawan for Masjid Karachi",
    "Masjid-e-Tooba Nikah booking",
    "Qazi for Masjid Nikah Karachi",
  ],
});

const KARACHI_MOSQUES_TABLE = [
  {
    mosque: "Masjid-e-Tooba & DHA Sector Mosques",
    area: "DHA Phases 1–8",
    ladiesSection: "Available in select sector mosques; Wakeel used otherwise",
    authority: "Clifton Cantonment Board (CBC)",
  },
  {
    mosque: "Bait-ul-Mukarram & Gulshan Mosques",
    area: "Gulshan-e-Iqbal & PECHS",
    ladiesSection: "Available in main halls on prior notice",
    authority: "Gulshan / Jinnah TMC Union Council",
  },
  {
    mosque: "New Memon Masjid & Old City Masajid",
    area: "Boulton Market, Saddar & Clifton",
    ladiesSection: "Typically gents-only; bridal consent via Wakeel",
    authority: "Saddar / Clifton TMC Union Council",
  },
  {
    mosque: "Jamia Masjid Farooq-e-Azam & Block Masajid",
    area: "North Nazimabad & FB Area",
    ladiesSection: "Separate hall on request in larger mosques",
    authority: "Nazimabad / Gulberg TMC",
  },
];

const MASJID_SLOTS = [
  {
    slot: "Post-Jummah (2:00 PM – 3:30 PM)",
    note: "Popular for daytime family gatherings. Confirm with the Masjid committee at least 5 days in advance so the main hall is clear after Friday prayers.",
  },
  {
    slot: "Asr to Maghrib Window",
    note: "Ideal calm window in Karachi mosques—gives 45–60 minutes for Khutbah, Ijab-o-Qubool, Dua, and dry-fruit / dates distribution without rushing.",
  },
  {
    slot: "After Maghrib or Isha",
    note: "Convenient for working guests in Saddar, PECHS, and Clifton. Our Nikah Khawan arrives 15 minutes prior to pre-check CNICs before Jamaat finishes.",
  },
];

const MOSQUE_FAQS = [
  {
    question: "Can we bring our own registered Nikah Khawan or Qazi to a Karachi mosque?",
    answer:
      "In most neighborhood mosques in DHA, Clifton, Gulshan, and North Nazimabad, families may bring their own Union Council (TMC) or Clifton Cantonment Board (CBC) registered Nikah Khawan or Qazi after informing the Masjid committee or Imam in advance.",
  },
  {
    question: "How is the bride's consent taken if the Karachi mosque has no ladies' section?",
    answer:
      "If the bride waits at home or in a separate vehicle/room, her father or appointed Wakeel (along with two witnesses) takes her verbal consent before or during the ceremony, and the Nikah Nama is signed by both parties.",
  },
  {
    question: "Are 18+ CNICs strictly checked for a Masjid Nikah in Karachi?",
    answer:
      "Yes. Under the Sindh Child Marriage Restraint Act 2013, both bride and groom must be at least 18 years old with original CNICs or NICOPs verified by the Nikah Khawan before the Khutbah.",
  },
  {
    question: "Does a Masjid Nikah in Karachi include an official NADRA-ready Nikah Nama?",
    answer:
      "Yes. Our registered Nikah Khawan issues the official 4-part Urdu Nikah Nama and enters it into the relevant Karachi TMC Union Council or Clifton Cantonment Board (CBC) register for NADRA MRC.",
  },
  {
    question: "What should the family bring to the mosque for the Nikah?",
    answer:
      "Bring original CNICs of the bride, groom, and two adult Muslim witnesses, plus agreed Haq Mehr and Columns 13–19 details. Dates (chuharay) or sweets are optional per family tradition.",
  },
  {
    question: "How early should we book a Nikah Khawan for a Friday Masjid Nikah in Karachi?",
    answer:
      "For Friday (Jummah) or weekend Asr slots in DHA, Clifton, and Gulshan, booking 5 to 7 days in advance is recommended so both Masjid timing and registrar availability are locked.",
  },
  {
    question: "How much does a Masjid Nikah Khawan in Karachi charge?",
    answer:
      "Charges depend on your Karachi area (DHA/Clifton vs. Gulshan/North Nazimabad), prayer slot, and whether you only need ceremony solemnization or full TMC/CBC register entry. All fees are shared upfront on WhatsApp.",
  },
  {
    question: "Can we request a bilingual Urdu and English Khutbah at a Karachi mosque?",
    answer:
      "Yes. Mention your language preference when booking on WhatsApp and we will assign a bilingual Karachi Nikah Khawan.",
  },
];

const KARACHI_MASJID_REVIEWS = [
  {
    couple: "Bilal & Sadia",
    area: "Clifton & DHA Phase 5, Karachi",
    quote:
      "Booked a registered Qazi for our Asr Masjid Nikah in DHA. CNICs were pre-checked under Sindh 18+ rules a day earlier so everything at the mosque finished in 30 minutes.",
  },
  {
    couple: "Kamran & Areeba",
    area: "Gulshan-e-Iqbal, Karachi",
    quote:
      "Very punctual and respectful. Handed over stamped Urdu Nikah Nama copies right after Dua and guided us on TMC Union Council entry.",
  },
  {
    couple: "Daniyal & Nimra",
    area: "North Nazimabad, Karachi",
    quote:
      "Transparent charges with zero surprises—our NADRA MRC was ready in 6 working days.",
  },
];

async function KarachiMosqueProviders() {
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

export default function KarachiMosqueNikahPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Traditional Nikah", path: "/traditional-nikah" },
      { name: "Karachi", path: "/traditional-nikah/karachi" },
      { name: "Masjid / Mosque", path: "/traditional-nikah/karachi/mosque" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Nikah in Masjid in Karachi",
      serviceType: "Mosque Nikah & Nikah Nama Registration",
      provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
      areaServed: { "@type": "City", name: "Karachi" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: MOSQUE_FAQS.map((f) => ({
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
            { label: "Masjid / Mosque" },
          ]}
          badge="Karachi · Sunnah Masjid Ceremony"
          title="Nikah in Masjid in Karachi"
          description="Book a Union Council or Cantonment Board registered Nikah Khawan for a dignified Masjid Nikah across DHA, Clifton, PECHS, Gulshan-e-Iqbal, Saddar, and North Nazimabad."
          imageSrc={VENUE_IMAGES.mosque}
          imageAlt="Pakistani mosque courtyard prepared for a Nikah ceremony in Karachi"
          primaryCta={{ label: "Book Karachi Nikah Khawan", href: "#providers" }}
          secondaryCta={{ label: "All Karachi Venues", href: "/traditional-nikah/karachi" }}
        />

        <AeoSummaryTable
          headingId="karachi-mosque-summary"
          eyebrow="Karachi Masjid Nikah Guide"
          title="Masjid Nikah Rules & Registration in Karachi"
          directAnswer="A Masjid Nikah in Karachi follows the Sunnah of conducting the Khutbah and Ijab-o-Qubool inside the mosque while completing full legal registration. Under Sindh law, both spouses must be 18+ with original CNICs, and the Nikah Nama is entered in the local TMC Union Council or Clifton Cantonment Board (CBC) register."
          rows={[
            { label: "Best Prayer Windows", value: "Post-Jummah, Asr–Maghrib, or After Maghrib" },
            { label: "Minimum Age (Sindh)", value: "Strictly 18+ years for bride and groom" },
            { label: "Witnesses", value: "2 adult Muslim male witnesses with original CNICs" },
            { label: "Registration", value: "Karachi TMC Union Council or CBC / FCB / MCB" },
          ]}
        />

        <section id="providers" className="border-t border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Registered Nikah Khawans for Masjid Nikah in Karachi
            </h2>
            <p className="mt-2 text-sm text-brand-ink-secondary">
              Contact our Karachi Nikah Khawan directly on WhatsApp to confirm your mosque, prayer slot, and documentation.
            </p>
            <div className="mt-8">
              <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-brand-bg" />}>
                <KarachiMosqueProviders />
              </Suspense>
            </div>
          </div>
        </section>

        {/* Karachi Mosques & Registration Authority Table */}
        <section className="border-t border-brand-border bg-brand-bg py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
                Local Mosque Coverage
              </span>
              <h2 className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
                Karachi Mosque Areas &amp; Registration Authorities
              </h2>
            </div>

            <div className="mt-8 overflow-x-auto rounded-2xl border border-brand-border bg-brand-surface shadow-xs">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-brand-border bg-brand-surface-warm text-xs uppercase tracking-wider text-brand-ink-secondary">
                    <th className="px-5 py-3.5 font-semibold">Mosque Cluster</th>
                    <th className="px-5 py-3.5 font-semibold">Karachi Areas</th>
                    <th className="px-5 py-3.5 font-semibold">Ladies Seating / Wakeel</th>
                    <th className="px-5 py-3.5 font-semibold">Registration Authority</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {KARACHI_MOSQUES_TABLE.map((row) => (
                    <tr key={row.mosque}>
                      <td className="px-5 py-4 font-semibold text-brand-ink">{row.mosque}</td>
                      <td className="px-5 py-4 text-brand-ink-secondary">{row.area}</td>
                      <td className="px-5 py-4 text-brand-ink-secondary">{row.ladiesSection}</td>
                      <td className="px-5 py-4 font-medium text-brand-primary">{row.authority}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Prayer Windows & Dual Checklist */}
        <section className="border-t border-brand-border bg-brand-surface-warm py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Best Prayer Timings &amp; Preparation Checklist
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {MASJID_SLOTS.map((item) => (
                <article key={item.slot} className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-primary text-brand-accent-light">
                    <Clock className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-bold text-brand-ink">{item.slot}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-ink-secondary">{item.note}</p>
                </article>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs">
                <div className="flex items-center gap-2 text-brand-primary">
                  <Landmark className="h-5 w-5" />
                  <h3 className="font-serif text-lg font-bold">What the Family Arranges</h3>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-brand-ink-secondary">
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Prior permission from the Karachi Masjid committee for your chosen prayer slot.</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Original 18+ CNICs of bride, groom, and two adult witnesses.</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Agreed Haq Mehr (prompt/deferred) and Columns 13–19 preferences.</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs">
                <div className="flex items-center gap-2 text-brand-primary">
                  <ShieldCheck className="h-5 w-5" />
                  <h3 className="font-serif text-lg font-bold">What Our Nikah Khawan Brings</h3>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-brand-ink-secondary">
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Official 4-part Urdu Nikah Nama booklet &amp; registered Union Council stamp.</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Urdu/English Nikah Khutbah, Ijab-o-Qubool, and Sunnah Dua.</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />TMC or Cantonment Board register entry for NADRA Marriage Certificate.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Karachi Masjid Reviews */}
        <section className="border-t border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Karachi Masjid Nikah Couple Reviews
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {KARACHI_MASJID_REVIEWS.map((rev) => (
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

        {/* FAQs + Other Karachi Venues */}
        <section className="border-t border-brand-border bg-brand-bg py-14 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Karachi Masjid Nikah FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={MOSQUE_FAQS} />
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link href="/traditional-nikah/karachi/shadi-hall" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Shadi Hall Nikah in Karachi</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/traditional-nikah/karachi/home" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Nikah at Home in Karachi</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/resources/best-mosques-for-nikah-in-karachi" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-xs font-semibold text-brand-primary hover:border-brand-accent">
                <span>Best Mosques for Nikah in Karachi</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/resources/sunnah-of-masjid-nikah-etiquette" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-xs font-semibold text-brand-primary hover:border-brand-accent">
                <span>Sunnah &amp; Etiquette of Masjid Nikah</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/traditional-nikah/karachi/registrar-office" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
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
