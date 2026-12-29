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
  title: "Nikah in Masjid in Faisalabad — D Ground, Peoples Colony & Madina Town Qazi",
  description:
    "Book an MCF Union Council registered Nikah Khawan & Qazi for Nikah in Masjid in Faisalabad (Jamia Masjid Kutchery Bazaar, D Ground, Peoples Colony, Madina Town, Civil Lines, Canal Road).",
  path: "/traditional-nikah/faisalabad/mosque",
  keywords: [
    "Nikah in Masjid in Faisalabad",
    "Nikah Khawan for Masjid Faisalabad",
    "Qazi for Masjid Nikah Faisalabad",
    "Peoples Colony D Ground Mosque Nikah",
    "Madina Town Faisalabad Masjid Nikah",
  ],
});

const FAISALABAD_MOSQUE_ZONES = [
  {
    zone: "D Ground & Peoples Colony (No. 1 & 2)",
    highlights: "Central Jamia mosques with spacious courtyards & easy parking",
    ladiesAccess: "Available in select main Jamia halls or via Wakeel",
    authority: "Municipal Corporation Faisalabad (MCF) UC",
  },
  {
    zone: "Madina Town & Susan Road",
    highlights: "Quiet residential block mosques ideal for Asr–Maghrib slots",
    ladiesAccess: "Typically gents-only; bridal consent via Wakeel",
    authority: "MCF Union Council",
  },
  {
    zone: "Civil Lines & Ghanta Ghar (8 Bazaars)",
    highlights: "Historic Jamia Masjid Kutchery Bazaar & city-center mosques",
    ladiesAccess: "Separate hall on prior committee request",
    authority: "MCF Central Union Council",
  },
  {
    zone: "Canal Road, Eden Valley & Wapda City",
    highlights: "Modern society Jamia Masajid with clean family halls",
    ladiesAccess: "Dedicated ladies' prayer gallery in main society mosques",
    authority: "FDA / District Council Faisalabad UC",
  },
];

const FAISALABAD_MASJID_REVIEWS = [
  {
    couple: "Taimoor & Ayesha",
    area: "Peoples Colony Jamia Masjid, Faisalabad",
    quote:
      "Instead of asking around for phone numbers, we booked on WhatsApp in ten minutes. Clean, punctual ceremony and proper MCF registration.",
  },
  {
    couple: "Waqas & Sana",
    area: "D Ground Mosque, Faisalabad",
    quote:
      "Maulana sahib arrived 15 minutes before Asr, verified CNICs calmly, and handed over stamped Nikah Nama copies right after Dua.",
  },
  {
    couple: "Bilal & Hira",
    area: "Madina Town, Faisalabad",
    quote:
      "Transparent charges and quick NADRA MRC guidance—received our certificate within 5 working days.",
  },
];

const FAISALABAD_MOSQUE_FAQS = [
  {
    question: "Can we bring our own registered Nikah Khawan to a Faisalabad mosque?",
    answer:
      "Yes. In most mosques across D Ground, Peoples Colony, Madina Town, Civil Lines, and Canal Road societies, families can bring an MCF-registered Nikah Khawan after informing the Masjid committee beforehand.",
  },
  {
    question: "Which authority registers Masjid Nikah ceremonies in Faisalabad?",
    answer:
      "City areas register under Municipal Corporation Faisalabad (MCF) Union Councils, while outer housing schemes like Wapda City and FDA City register under their respective District Council Union Councils.",
  },
  {
    question: "What is the best time for a Masjid Nikah in Faisalabad?",
    answer:
      "Post-Jummah (2:00 PM–3:15 PM) and Asr-to-Maghrib windows are preferred for calm prayer halls and daytime family photos.",
  },
  {
    question: "How is the bride's consent taken if the Faisalabad mosque has no ladies' area?",
    answer:
      "Her father or appointed Wakeel (along with two adult witnesses) takes her consent at home or in a private room, and she signs the Punjab Nikah Nama.",
  },
  {
    question: "What documents are required for a Masjid Nikah in Faisalabad?",
    answer:
      "Original 18+ CNICs (or Passports/NICOPs) of the bride, groom, and two adult Muslim witnesses, plus agreed Haq Mehr and Columns 13–19 details.",
  },
  {
    question: "How long does NADRA MRC issuance take in Faisalabad?",
    answer:
      "Once your Nikah Khawan enters the signed Punjab Nikah Nama in the Faisalabad Union Council register, the computerized NADRA MRC is typically issued in 3 to 7 working days.",
  },
  {
    question: "Do your Nikah Khawans cover Canal Road, Eden Valley, and Wapda City mosques?",
    answer:
      "Yes. We cover all major Faisalabad neighborhoods and Canal Road housing societies.",
  },
  {
    question: "Can we request an Urdu and Punjabi/English explanation during the Khutbah?",
    answer:
      "Yes—let us know your family's language preference on WhatsApp when booking.",
  },
];

async function FaisalabadMosqueProviders() {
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

export default function FaisalabadMosqueNikahPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Traditional Nikah", path: "/traditional-nikah" },
      { name: "Faisalabad", path: "/traditional-nikah/faisalabad" },
      { name: "Masjid / Mosque", path: "/traditional-nikah/faisalabad/mosque" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Nikah in Masjid in Faisalabad",
      serviceType: "Mosque Nikah & MCF Registration",
      provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
      areaServed: { "@type": "City", name: "Faisalabad" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAISALABAD_MOSQUE_FAQS.map((f) => ({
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
            { label: "Masjid / Mosque" },
          ]}
          badge="Faisalabad · D Ground, Peoples Colony & Canal Rd"
          title="Nikah in Masjid in Faisalabad"
          description="Book an MCF Union Council registered Nikah Khawan & Qazi for a Sunnah Masjid Nikah across D Ground, Peoples Colony, Madina Town, Civil Lines, and Canal Road."
          imageSrc={VENUE_IMAGES.mosque}
          imageAlt="Sunlit Faisalabad mosque courtyard prepared for a traditional Masjid Nikah"
          primaryCta={{ label: "Book Faisalabad Nikah Khawan", href: "#providers" }}
          secondaryCta={{ label: "All Faisalabad Venues", href: "/traditional-nikah/faisalabad" }}
        />

        <AeoSummaryTable
          headingId="faisalabad-mosque-summary"
          eyebrow="Faisalabad Masjid Nikah"
          title="Masjid Nikah Rules & Authorities in Faisalabad"
          directAnswer="A Masjid Nikah in Faisalabad is conducted at D Ground, Peoples Colony, Madina Town, Civil Lines, or Canal Road society mosques by an MCF-registered Nikah Khawan. The signed Punjab Nikah Nama is entered in the local Union Council register for NADRA MRC."
          rows={[
            { label: "Best Windows", value: "Post-Jummah (2–3:15 PM) or Asr–Maghrib" },
            { label: "Authorities", value: "Municipal Corporation Faisalabad (MCF) / District UC" },
            { label: "Witnesses", value: "2 adult Muslim witnesses with original 18+ CNICs" },
            { label: "NADRA MRC", value: "3–7 working days after Union Council entry" },
          ]}
        />

        <section id="providers" className="border-t border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Registered Nikah Khawans for Masjid Nikah in Faisalabad
            </h2>
            <p className="mt-2 text-sm text-brand-ink-secondary">
              Message on WhatsApp with your Faisalabad mosque name, area, and preferred prayer slot.
            </p>
            <div className="mt-8">
              <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-brand-bg" />}>
                <FaisalabadMosqueProviders />
              </Suspense>
            </div>
          </div>
        </section>

        {/* City vs Canal Society Mosques */}
        <section className="border-t border-brand-border bg-brand-surface-warm py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Central Faisalabad Mosques vs. Canal Road Society Masajid
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              <article className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs">
                <div className="flex items-center gap-2 text-brand-primary">
                  <Landmark className="h-5 w-5" />
                  <h3 className="font-serif text-lg font-bold">D Ground, Peoples Colony &amp; Civil Lines</h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-brand-ink-secondary">
                  Well-known central mosques with quick MCF Union Council registration and convenient access for families across central Faisalabad.
                </p>
              </article>
              <article className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs">
                <div className="flex items-center gap-2 text-brand-primary">
                  <Clock className="h-5 w-5" />
                  <h3 className="font-serif text-lg font-bold">Canal Road, Eden Valley &amp; Wapda City</h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-brand-ink-secondary">
                  Modern Jamia mosques with ample car parking, air-conditioned halls, and dedicated ladies&apos; sections for peaceful family ceremonies.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Zones Table + Checklist */}
        <section className="border-t border-brand-border bg-brand-bg py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Faisalabad Mosque Zones &amp; Registration Authorities
            </h2>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-brand-border bg-brand-surface shadow-xs">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-brand-border bg-brand-surface-warm text-xs uppercase tracking-wider text-brand-ink-secondary">
                    <th className="px-5 py-3.5 font-semibold">Faisalabad Zone</th>
                    <th className="px-5 py-3.5 font-semibold">Mosque Highlights</th>
                    <th className="px-5 py-3.5 font-semibold">Ladies Access</th>
                    <th className="px-5 py-3.5 font-semibold">Authority</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {FAISALABAD_MOSQUE_ZONES.map((row) => (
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
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Prior slot confirmation with the Faisalabad Masjid committee.</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Original 18+ CNICs of couple and two adult witnesses.</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Agreed Haq Mehr &amp; Columns 13–19 details.</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs">
                <div className="flex items-center gap-2 text-brand-primary">
                  <ShieldCheck className="h-5 w-5" />
                  <h3 className="font-serif text-lg font-bold">What Our Faisalabad Nikah Khawan Handles</h3>
                </div>
                <ul className="mt-4 space-y-2 text-sm text-brand-ink-secondary">
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Official 4-part Punjab Urdu Nikah Nama &amp; licensed stamp.</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />Urdu/English Khutbah, Ijab-o-Qubool, and Dua.</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />MCF / District Union Council entry for NADRA MRC.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Reviews */}
        <section className="border-t border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Faisalabad Masjid Nikah Reviews
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {FAISALABAD_MASJID_REVIEWS.map((rev) => (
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
              Faisalabad Masjid Nikah FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={FAISALABAD_MOSQUE_FAQS} />
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link href="/traditional-nikah/faisalabad/shadi-hall" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Shadi Hall Nikah in Faisalabad</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/traditional-nikah/faisalabad/home" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Nikah at Home in Faisalabad</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/traditional-nikah/faisalabad/registrar-office" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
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
