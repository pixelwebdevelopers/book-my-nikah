import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, Clock } from "lucide-react";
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
  title: "Nikah Khawan for Shadi Hall in Islamabad — Marquee, Hotel & Farmhouse Nikah",
  description:
    "Book a registered, bilingual Nikah Khawan for your Shadi Hall, Marquee, Hotel, or Farmhouse in Islamabad (Club Road, Margalla Road, E-11, Chak Shahzad, Gulberg Greens, Expressway) with ICT registration.",
  path: "/traditional-nikah/islamabad/shadi-hall",
  keywords: [
    "Nikah Khawan for Shadi Hall in Islamabad",
    "Nikah Khawan for Marquee Islamabad",
    "Serena Marriott Club Road Nikah Khawan",
    "Chak Shahzad Farmhouse Nikah Islamabad",
    "E-11 Marquee Qazi Islamabad",
  ],
});

const ISLAMABAD_HALL_TIMELINE = [
  {
    step: "01",
    title: "24h WhatsApp Document Verification",
    detail: "Pre-submit CNICs / Passports and Haq Mehr details so the ICT Nikah Nama is drafted accurately before your Barat arrives.",
  },
  {
    step: "02",
    title: "Punctual Marquee or Hotel Arrival",
    detail: "Our Islamabad Nikah Khawan arrives 20 minutes early across Club Road, Margalla Road, E-11, or Chak Shahzad farmhouses.",
  },
  {
    step: "03",
    title: "VIP Suite Signing + Bilingual Stage Khutbah",
    detail: "Quietly verify signatures in the bridal suite, then conduct the Khutbah and Ijab-o-Qubool in Urdu & English on the main stage.",
  },
  {
    step: "04",
    title: "Pre-Curfew Finish & ICT Register Entry",
    detail: "Ceremony wraps smoothly ahead of Islamabad's 10:00 PM curfew, with stamped Nikah Nama copies ready for NADRA MRC & MoFA.",
  },
];

const ISLAMABAD_CORRIDORS = [
  {
    corridor: "Club Road & Constitution Ave",
    venues: "Serena, Marriott, Islamabad Club & Diplomatic venues",
    note: "Security gate clearance & bilingual English/Urdu Khutbah available",
    authority: "ICT Urban Union Council",
  },
  {
    corridor: "Margalla Road & E-11 Marquees",
    venues: "Grand marquees & hillside outdoor lawns",
    note: "Ideal for sunset/early-evening Barat ahead of 10 PM ICT curfew",
    authority: "ICT Union Council",
  },
  {
    corridor: "Chak Shahzad & Park Road",
    venues: "Private wedding farmhouses & estate lawns",
    note: "Confirm exact farmhouse pin on WhatsApp for punctual arrival",
    authority: "ICT Rural Union Council",
  },
  {
    corridor: "Islamabad Expressway, Gulberg Greens & H-8",
    venues: "Modern banquet halls & multi-hall marquees",
    note: "Allow 20 min Expressway buffer during weekend rush",
    authority: "ICT Union Council",
  },
];

const ISLAMABAD_HALL_REVIEWS = [
  {
    couple: "Zain & Mariam",
    area: "Club Road Venue, Islamabad",
    quote:
      "We had guests from the UK and Canada—our Nikah Khawan delivered the Khutbah in both Urdu and English and handled all ICT paperwork effortlessly.",
  },
  {
    couple: "Ahsan & Sana",
    area: "E-11 Marquee, Islamabad",
    quote:
      "Very punctual and well-dressed. Signing in the bridal room before the stage announcement saved so much time before the 10 PM closing.",
  },
  {
    couple: "Omar & Hina",
    area: "Chak Shahzad Farmhouse, Islamabad",
    quote:
      "Clean, organized service. Sent CNICs on WhatsApp a day before and received our stamped Nikah Nama right after Dua.",
  },
];

const ISLAMABAD_HALL_FAQS = [
  {
    question: "What is the best time to schedule a Nikah Khawan at an Islamabad marquee?",
    answer:
      "Because Islamabad Capital Territory (ICT) enforces a 10:00 PM curfew on wedding halls and marquees, scheduling the Nikah between 7:30 PM and 8:30 PM ensures a relaxed ceremony before dinner.",
  },
  {
    question: "Do your Nikah Khawans cover Club Road hotels and Chak Shahzad farmhouses?",
    answer:
      "Yes. Our registered Islamabad Nikah Khawans serve Serena, Marriott, Islamabad Club, E-11 marquees, Margalla Road lawns, Chak Shahzad farmhouses, and Gulberg Greens.",
  },
  {
    question: "Can we request a bilingual English and Urdu Khutbah for international guests?",
    answer:
      "Yes. Many Islamabad weddings include overseas relatives and diplomats—bilingual Urdu/English Nikah Khawans are available on request.",
  },
  {
    question: "Should we sign the Nikah Nama in the bridal suite or on the main stage?",
    answer:
      "Signing and checking CNICs in the quiet bridal suite before going on stage avoids errors from hall music and crowding, while still letting you hold the Khutbah and Dua on stage.",
  },
  {
    question: "Can foreign nationals or dual citizens complete their Nikah at an Islamabad marquee?",
    answer:
      "Yes. They simply share their passport, visa/POC/NICOP, and required marital-status documents beforehand so the ICT Nikah Nama is drafted accurately for MoFA attestation.",
  },
  {
    question: "How early should we book for spring (March–April) or autumn (October–November) in Islamabad?",
    answer:
      "Outdoor marquee and farmhouse weekends in Islamabad book up quickly—reserving your Nikah Khawan 7 to 14 days ahead is recommended.",
  },
  {
    question: "Do we need to arrange microphones at the Islamabad hall?",
    answer:
      "Yes—ask your banquet manager for two cordless microphones at the Nikah partition so both families hear the Ijab-o-Qubool clearly.",
  },
  {
    question: "How soon is the NADRA MRC issued after an Islamabad marquee Nikah?",
    answer:
      "After ICT Union Council entry, your computerized NADRA MRC is typically ready within 3 to 5 working days.",
  },
];

async function IslamabadHallProviders() {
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

export default function IslamabadShadiHallNikahPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Traditional Nikah", path: "/traditional-nikah" },
      { name: "Islamabad", path: "/traditional-nikah/islamabad" },
      { name: "Shadi Hall", path: "/traditional-nikah/islamabad/shadi-hall" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Nikah Khawan for Shadi Hall in Islamabad",
      serviceType: "Marquee, Hotel & Farmhouse Nikah Service",
      provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
      areaServed: { "@type": "City", name: "Islamabad" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: ISLAMABAD_HALL_FAQS.map((f) => ({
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
            { label: "Shadi Hall / Marquee" },
          ]}
          badge="Islamabad · Marquees, Hotels & Farmhouses"
          title="Nikah Khawan for Shadi Hall &amp; Marquee in Islamabad"
          description="Book a punctual, ICT-registered, bilingual Nikah Khawan for your Shadi Hall, Hotel Ballroom, Marquee, or Farmhouse across Club Road, E-11, Margalla Road, Chak Shahzad, and Gulberg Greens."
          imageSrc={VENUE_IMAGES["shadi-hall"]}
          imageAlt="Islamabad wedding marquee and banquet hall stage decorated for a Nikah ceremony"
          primaryCta={{ label: "Book Hall Nikah Khawan", href: "#providers" }}
          secondaryCta={{ label: "All Islamabad Venues", href: "/traditional-nikah/islamabad" }}
        />

        {/* 4-Stage Timeline */}
        <section className="border-t border-brand-border bg-brand-surface-warm py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              How Our Nikah Khawan Runs Your Islamabad Marquee Ceremony
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {ISLAMABAD_HALL_TIMELINE.map((item) => (
                <article key={item.step} className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-primary text-xs font-bold text-brand-ink-on-dark">
                    {item.step}
                  </span>
                  <h3 className="mt-4 font-serif text-lg font-bold text-brand-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-ink-secondary">{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="providers" className="border-t border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Registered Nikah Khawans for Islamabad Shadi Halls &amp; Farmhouses
            </h2>
            <p className="mt-2 text-sm text-brand-ink-secondary">
              Message on WhatsApp with your Islamabad venue name, sector/road, and Barat date.
            </p>
            <div className="mt-8">
              <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-brand-bg" />}>
                <IslamabadHallProviders />
              </Suspense>
            </div>
          </div>
        </section>

        {/* Corridors Table + Curfew Cards */}
        <section className="border-t border-brand-border bg-brand-bg py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Islamabad Banquet, Hotel &amp; Farmhouse Corridors
            </h2>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-brand-border bg-brand-surface shadow-xs">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-brand-border bg-brand-surface-warm text-xs uppercase tracking-wider text-brand-ink-secondary">
                    <th className="px-5 py-3.5 font-semibold">Islamabad Corridor</th>
                    <th className="px-5 py-3.5 font-semibold">Venues</th>
                    <th className="px-5 py-3.5 font-semibold">Planning Note</th>
                    <th className="px-5 py-3.5 font-semibold">Authority</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {ISLAMABAD_CORRIDORS.map((row) => (
                    <tr key={row.corridor}>
                      <td className="px-5 py-4 font-semibold text-brand-ink">{row.corridor}</td>
                      <td className="px-5 py-4 text-brand-ink-secondary">{row.venues}</td>
                      <td className="px-5 py-4 text-brand-ink-secondary">{row.note}</td>
                      <td className="px-5 py-4 font-medium text-brand-primary">{row.authority}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs">
                <div className="flex items-center gap-2 text-brand-primary">
                  <Clock className="h-5 w-5" />
                  <h3 className="font-serif text-lg font-bold">ICT 10:00 PM Event Curfew</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-brand-ink-secondary">
                  Islamabad venues strictly enforce the 10:00 PM closing rule. Pre-checking CNICs via WhatsApp ensures your Nikah wraps up by 8:30 PM with zero rush.
                </p>
              </div>
              <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs">
                <div className="flex items-center gap-2 text-brand-primary">
                  <Building2 className="h-5 w-5" />
                  <h3 className="font-serif text-lg font-bold">Bilingual Diplomatic &amp; Expat Ceremonies</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-brand-ink-secondary">
                  For Club Road hotels and international guests, our Nikah Khawans conduct the Khutbah and key terms in both Urdu and English and prepare MoFA-ready paperwork.
                </p>
              </div>
            </div>
          </div>
        </section>

        <AeoSummaryTable
          headingId="islamabad-hall-summary"
          eyebrow="Islamabad Shadi Hall Quick Facts"
          title="Key Facts for Islamabad Marquee & Hotel Nikah"
          directAnswer="For a Shadi Hall, Hotel, or Farmhouse Nikah in Islamabad, schedule your ceremony between 7:30 PM and 8:30 PM ahead of the 10:00 PM ICT curfew, sign in a quiet bridal suite, and register under the relevant ICT Union Council for NADRA MRC and MoFA attestation."
          rows={[
            { label: "Recommended Slot", value: "7:30 PM – 8:30 PM (before 10 PM ICT curfew)" },
            { label: "Venues Covered", value: "Club Road, E-11, Margalla Road, Chak Shahzad, Gulberg Greens" },
            { label: "Languages", value: "Urdu, English & Arabic bilingual Khutbah" },
            { label: "Registration", value: "ICT Union Councils (MoFA & NADRA MRC ready)" },
          ]}
        />

        {/* Reviews */}
        <section className="border-t border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Islamabad Marquee &amp; Hotel Nikah Reviews
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {ISLAMABAD_HALL_REVIEWS.map((rev) => (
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
              Islamabad Shadi Hall Nikah FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={ISLAMABAD_HALL_FAQS} />
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link href="/traditional-nikah/islamabad/mosque" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Masjid Nikah in Islamabad</span><ArrowRight className="h-3.5 w-3.5" />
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
