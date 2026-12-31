import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, HeartHandshake, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbSchema, constructMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHero } from "@/components/layout/PageHero";
import { AeoSummaryTable } from "@/components/services/AeoSummaryTable";
import { FaqAccordion } from "@/components/home/FaqAccordion";

export const metadata: Metadata = constructMetadata({
  title: "Sunnah of Masjid Nikah: Blessings, Hadith & Practical Etiquette (2027)",
  description:
    "Discover the Prophetic Sunnah of solemnizing Nikah in a Masjid, authentic Hadith on simplicity and Barakah, Khutbah-tul-Haajah, and practical Masjid etiquette in Pakistan.",
  path: "/resources/sunnah-of-masjid-nikah-etiquette",
  type: "article",
  keywords: [
    "Sunnah of Masjid Nikah",
    "Nikah in Mosque Hadith",
    "Masjid Nikah etiquette Pakistan",
    "Simple Islamic Nikah blessings",
    "Benefits of Nikah in Masjid",
  ],
});

const SUNNAH_PRINCIPLES = [
  {
    label: "1. Simplicity & Barakah",
    value: "The Prophet (peace be upon him) taught that the most blessed Nikah is the one with the least financial burden.",
  },
  {
    label: "2. Public Announcement (I'lan)",
    value: "Conducting Nikah in the Masjid openly announces the marriage in a sacred, dignified gathering.",
  },
  {
    label: "3. Khutbah-tul-Haajah",
    value: "The Nikah Khawan recites the prophetic sermon reminding the couple of Taqwa and kindness.",
  },
  {
    label: "4. Mutual Dua & Dates (Chuharay)",
    value: "After Ijab-o-Qabool, attendees offer the Sunnah Dua ('Barakallahu laka...') and share simple dates.",
  },
  {
    label: "5. Respecting the House of Allah",
    value: "Keep voices calm, attire modest, and photography minimal so worshippers are not disturbed.",
  },
  {
    label: "6. Complete Legal Registration",
    value: "Pair the Masjid ceremony with a licensed Nikah Khawan so the Form II Nikah Nama is legally filed.",
  },
];

const SUNNAH_VS_CUSTOMS = [
  {
    aspect: "Ceremony Venue & Cost",
    sunnah: "Simple Masjid gathering with zero extravagant stage or lighting expenses",
    custom: "Heavy floral stages and multi-lakh venue rentals before Walima",
  },
  {
    aspect: "Hospitality",
    sunnah: "Simple dates (chuharay) or modest refreshments after Dua",
    custom: "Mandatory lavish multi-course menus expected at the Nikah itself",
  },
  {
    aspect: "Atmosphere",
    sunnah: "Focus on Quran, Khutbah-tul-Haajah, consent, and heartfelt prayers",
    custom: "Loud music, flash photography, and delayed prayer schedules",
  },
];

const MASJID_FAQS = [
  {
    question: "Is it Sunnah to perform Nikah inside a Masjid?",
    answer:
      "Yes. Classical scholars recommend conducting Nikah in a Masjid because it brings spiritual serenity, encourages modesty, and fulfills the Sunnah of publicly announcing the marriage in a blessed gathering.",
  },
  {
    question: "Can we still get an official NADRA Marriage Certificate after a Masjid Nikah?",
    answer:
      "Yes—provided the ceremony is conducted or witnessed by a government-licensed Nikah Khawan (Nikah Registrar) who enters your marriage into the bound Union Council register.",
  },
  {
    question: "Which cities does BookMyNikah cover for Masjid Nikah?",
    answer:
      "We provide licensed Nikah Khawans for Masjid Nikah ceremonies across Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, and Multan.",
  },
  {
    question: "What is the best time to schedule a Masjid Nikah in Pakistan?",
    answer:
      "Post-Asr and post-Maghrib are the most common and peaceful windows, giving families time before the next prayer.",
  },
  {
    question: "How is the bride's consent taken if the Masjid has no ladies' section?",
    answer:
      "The licensed Nikah Khawan and two witnesses visit the bride in a nearby family room, home, or car to take her direct consent and signature before returning to the Masjid hall for the groom's Ijab-o-Qabool.",
  },
  {
    question: "Can we host a simple Masjid Nikah now and a Walima later?",
    answer:
      "Yes. Many Pakistani families hold a peaceful Sunnah Masjid Nikah first and celebrate the Walima separately—keeping both occasions dignified and stress-free.",
  },
];

export default function SunnahMasjidNikahPage() {
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Resources", path: "/resources" },
    {
      name: "Sunnah of Masjid Nikah",
      path: "/resources/sunnah-of-masjid-nikah-etiquette",
    },
  ]);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline:
      "Sunnah of Masjid Nikah: Blessings, Hadith & Practical Etiquette (2027)",
    description:
      "Islamic guidance on the blessings of Masjid Nikah, simplicity in marriage, and practical Masjid etiquette for families in Pakistan.",
    author: { "@type": "Organization", name: siteConfig.name },
    publisher: { "@type": "Organization", name: siteConfig.name },
    mainEntityOfPage: `${siteConfig.url}/resources/sunnah-of-masjid-nikah-etiquette`,
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: MASJID_FAQS.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <div className="min-h-screen bg-brand-bg text-brand-ink">
      <JsonLd data={[breadcrumb, articleSchema, faqSchema]} />
      <SiteHeader />

      <main>
        <PageHero
          badge="Islamic Tradition & Etiquette"
          title="Sunnah of Masjid Nikah: Blessings & Etiquette"
          description="Why more families across Pakistan choose a peaceful, Sunnah-aligned Masjid Nikah—and how to pair spiritual simplicity with complete legal registration."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Resources", href: "/resources" },
            { label: "Sunnah of Masjid Nikah" },
          ]}
          imageSrc="/images/resources/sunnah-masjid-nikah.jpg"
          imageAlt="Grand Pakistani mosque courtyard for a blessed Sunnah Nikah"
          primaryCta={{
            label: "Book Traditional Nikah",
            href: "/traditional-nikah",
          }}
          secondaryCta={{
            label: "Karachi Masjid Guide",
            href: "/resources/best-mosques-for-nikah-in-karachi",
          }}
        />

        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 sm:p-8">
              <div className="flex items-center gap-2 text-brand-primary">
                <Sparkles className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Barakah in Simplicity
                </span>
              </div>
              <h2 className="mt-2 font-serif text-2xl font-bold text-brand-ink">
                Why the Masjid Is the Most Blessed Setting for Nikah
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-brand-ink-secondary sm:text-base">
                Islam encourages ease, humility, and gratitude at the start of
                married life. Performing the Nikah inside a Masjid naturally
                centers the occasion on remembrance of Allah, eliminates
                unnecessary extravagance, and brings elders and community
                members together in prayer for the couple.
              </p>
            </div>

            <AeoSummaryTable
              headingId="sunnah-masjid-pillars"
              eyebrow="Sunnah & Etiquette"
              title="Key Pillars of a Sunnah Masjid Nikah"
              directAnswer="Performing Nikah in a Masjid follows the Prophetic Sunnah of simplicity, public announcement, Khutbah-tul-Haajah, and Dua—paired with legal Union Council registration."
              rows={SUNNAH_PRINCIPLES}
            />

            {/* Sunnah vs Custom Table */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-brand-primary">
                <HeartHandshake className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Sunnah vs. Cultural Pressure
                </span>
              </div>
              <h2 className="font-serif text-2xl font-bold text-brand-ink">
                Sunnah Masjid Nikah vs. Costly Cultural Customs
              </h2>
              <div className="overflow-x-auto rounded-2xl border border-brand-border bg-brand-surface">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-brand-border bg-brand-surface-subtle text-xs uppercase text-brand-ink-secondary">
                    <tr>
                      <th className="px-5 py-3.5 font-semibold">Aspect</th>
                      <th className="px-5 py-3.5 font-semibold">Sunnah Approach</th>
                      <th className="px-5 py-3.5 font-semibold">Avoidable Custom</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-border">
                    {SUNNAH_VS_CUSTOMS.map((row) => (
                      <tr key={row.aspect}>
                        <td className="px-5 py-4 font-semibold text-brand-ink">
                          {row.aspect}
                        </td>
                        <td className="px-5 py-4 text-brand-primary font-medium">
                          {row.sunnah}
                        </td>
                        <td className="px-5 py-4 text-brand-ink-secondary">
                          {row.custom}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 sm:p-8">
              <div className="flex items-center gap-2 text-brand-primary">
                <BookOpen className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  City Mosque Booking Pages
                </span>
              </div>
              <h2 className="mt-2 font-serif text-xl font-bold text-brand-ink">
                Book a Licensed Nikah Khawan for Your City Masjid
              </h2>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {[
                  { city: "Lahore", href: "/traditional-nikah/lahore/mosque" },
                  { city: "Karachi", href: "/traditional-nikah/karachi/mosque" },
                  { city: "Islamabad", href: "/traditional-nikah/islamabad/mosque" },
                  { city: "Rawalpindi", href: "/traditional-nikah/rawalpindi/mosque" },
                  { city: "Faisalabad", href: "/traditional-nikah/faisalabad/mosque" },
                  { city: "Multan", href: "/traditional-nikah/multan/mosque" },
                ].map((item) => (
                  <Link
                    key={item.city}
                    href={item.href}
                    className="flex items-center justify-between rounded-xl border border-brand-border bg-brand-bg px-4 py-3 text-sm font-semibold text-brand-ink hover:border-brand-accent hover:text-brand-primary"
                  >
                    <span className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-brand-primary" />
                      {item.city}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-brand-border bg-brand-surface py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Frequently Asked Questions
            </h2>
            <div className="mt-6">
              <FaqAccordion items={MASJID_FAQS} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
