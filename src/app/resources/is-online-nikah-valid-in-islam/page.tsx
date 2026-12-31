import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Globe, Scale, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbSchema, constructMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHero } from "@/components/layout/PageHero";
import { AeoSummaryTable } from "@/components/services/AeoSummaryTable";
import { FaqAccordion } from "@/components/home/FaqAccordion";

export const metadata: Metadata = constructMetadata({
  title: "Is Online Nikah Valid in Islam? Shariah & Legal Rulings",
  description:
    "Understand the Shariah conditions for Online Nikah via video call: Majlis-e-Aqd, Wakeel (proxy) authorization, witnesses, and legal validity under Pakistani law (MFLO 1961).",
  path: "/resources/is-online-nikah-valid-in-islam",
  type: "article",
  keywords: [
    "Is Online Nikah valid in Islam",
    "Online Nikah Shariah rulings",
    "Online Nikah Wakeel rules Pakistan",
    "Video call Nikah Islamic validity",
  ],
});

const SHARIAH_CONDITIONS = [
  {
    label: "1. Offer & Acceptance (Ijab-o-Qabool)",
    value: "Clear consent spoken by the bride and groom (or their authorized Wakeels) in one continuous session.",
  },
  {
    label: "2. Unity of Session (Ittihad-ul-Majlis)",
    value: "Both parties, the Nikah Khawan, and witnesses remain connected live with clear audio/video.",
  },
  {
    label: "3. Two Adult Muslim Witnesses",
    value: "Two sane, adult Muslim witnesses physically present with the Wakeel/Nikah Khawan who hear the offer and acceptance.",
  },
  {
    label: "4. Wakeel (Proxy) Authorization",
    value: "When a spouse is abroad, appointing a local Wakeel via Wakalat Nama ensures strict Hanafi/majority compliance.",
  },
  {
    label: "5. Haq Mehr Agreement",
    value: "Mutually agreed prompt or deferred dower stated openly and recorded in Nikah Nama Columns 13–16.",
  },
  {
    label: "6. Pakistani Statutory Registration",
    value: "Signed Form II Nikah Nama entered in the Union Council register for a NADRA MRC & spouse visa.",
  },
];

const ONLINE_VALIDITY_FAQS = [
  {
    question: "Is an Online Nikah over Zoom, Google Meet, or WhatsApp Video valid in Islam?",
    answer:
      "Yes, when all pillars of Nikah are fulfilled: free consent (Ijab-o-Qabool), two qualified Muslim witnesses who clearly hear and confirm the identities, agreed Haq Mehr, and—under the safest scholarly practice—an authorized Wakeel physically present in the assembly where the contract is signed.",
  },
  {
    question: "Why do scholars recommend appointing a Wakeel for Online Nikah?",
    answer:
      "Classical Islamic jurisprudence requires unity of the assembly (Majlis-e-Aqd) between the contracting parties and the witnesses. Appointing a Wakeel in Pakistan via a Wakalat Nama ensures the physical assembly and witnesses are together in one room while the overseas spouse participates live on video.",
  },
  {
    question: "Is an Online Nikah legally recognized in Pakistan for NADRA MRC and visas?",
    answer:
      "Yes. When solemnized by a Union Council-licensed Nikah Khawan and signed by the Wakeel and witnesses on Form II, the marriage is legally registered in Pakistan and eligible for a computerized NADRA MRC and MoFA attestation.",
  },
  {
    question: "Do foreign embassies (UK, USA, UAE, Saudi Arabia) accept Online Nikah?",
    answer:
      "Embassies evaluate the official NADRA Marriage Registration Certificate (MRC) and MoFA-attested Nikah Nama. Because requirements vary by country (especially if neither spouse met in person before filing), consult your destination immigration rules alongside our MoFA attestation guide.",
  },
];

export default function IsOnlineNikahValidPage() {
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Resources", path: "/resources" },
    {
      name: "Is Online Nikah Valid in Islam?",
      path: "/resources/is-online-nikah-valid-in-islam",
    },
  ]);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Is Online Nikah Valid in Islam? Shariah & Legal Rulings",
    description:
      "Comprehensive Shariah and Pakistani legal breakdown of Online Nikah validity, Majlis-e-Aqd, Wakeel representation, and NADRA MRC registration.",
    author: { "@type": "Organization", name: siteConfig.name },
    publisher: { "@type": "Organization", name: siteConfig.name },
    mainEntityOfPage: `${siteConfig.url}/resources/is-online-nikah-valid-in-islam`,
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: ONLINE_VALIDITY_FAQS.map((f) => ({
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
          badge="Shariah & Legal Guide"
          title="Is Online Nikah Valid in Islam? Shariah & Legal Rulings"
          description="How video-link Nikah satisfies Islamic jurisprudence through Wakeel representation, live witnessing, and official Pakistani Union Council registration."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Resources", href: "/resources" },
            { label: "Is Online Nikah Valid in Islam?" },
          ]}
          imageSrc="/images/service-online.webp"
          imageAlt="Online Nikah video ceremony conducted by a licensed Islamic scholar"
          primaryCta={{ label: "Book Online Nikah", href: "/online-nikah" }}
          secondaryCta={{
            label: "Wakalat Nama Guide",
            href: "/resources/wakalat-nama-online-nikah-pakistan",
          }}
        />

        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 sm:p-8">
              <div className="flex items-center gap-2 text-brand-primary">
                <ShieldCheck className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Scholarly Consensus &amp; Practice
                </span>
              </div>
              <h2 className="mt-2 font-serif text-2xl font-bold text-brand-ink">
                Shariah Principle: Presence, Consent, and Representation
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-brand-ink-secondary sm:text-base">
                In Islamic law, marriage is a solemn contract (*Aqd*) built on
                clear offer and acceptance (*Ijab-o-Qabool*), free consent, Haq
                Mehr, and two qualified Muslim witnesses. When bride and groom
                are in different countries, contemporary jurists and Darul Iftas
                across Pakistan recognize Online Nikah as valid{" "}
                <strong className="text-brand-ink">
                  when conducted via a duly authorized Wakeel (proxy) in the
                  physical presence of witnesses and the Nikah Khawan
                </strong>{" "}
                while both spouses join live on video.
              </p>
            </div>

            <AeoSummaryTable
              headingId="online-nikah-pillars"
              eyebrow="Shariah & Legal Pillars"
              title="6 Essential Pillars of a Valid Online Nikah"
              directAnswer="Online Nikah is valid in Islam and Pakistani law when offer and acceptance (Ijab-o-Qabool), two witnesses, Haq Mehr, and Wakeel proxy representation are completed and registered on Form II."
              rows={SHARIAH_CONDITIONS}
            />

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-brand-border bg-brand-surface p-6">
                <Globe className="h-5 w-5 text-brand-primary" />
                <h3 className="mt-3 font-serif text-lg font-bold text-brand-ink">
                  Overseas Spouse Countries Covered
                </h3>
                <p className="mt-2 text-sm text-brand-ink-secondary">
                  BookMyNikah arranges Online Nikah ceremonies with full Union
                  Council registration for couples in the UK, UAE, Saudi Arabia,
                  USA, Canada, and Europe.
                </p>
                <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
                  <Link href="/online-nikah/uk" className="text-brand-primary hover:underline">
                    UK →
                  </Link>
                  <Link href="/online-nikah/uae" className="text-brand-primary hover:underline">
                    UAE →
                  </Link>
                  <Link href="/online-nikah/saudi-arabia" className="text-brand-primary hover:underline">
                    Saudi Arabia →
                  </Link>
                  <Link href="/online-nikah/usa" className="text-brand-primary hover:underline">
                    USA →
                  </Link>
                  <Link href="/online-nikah/canada" className="text-brand-primary hover:underline">
                    Canada →
                  </Link>
                </div>
              </div>

              <div className="rounded-2xl border border-brand-border bg-brand-surface p-6">
                <Scale className="h-5 w-5 text-brand-primary" />
                <h3 className="mt-3 font-serif text-lg font-bold text-brand-ink">
                  Why Legal Registration Must Follow
                </h3>
                <p className="mt-2 text-sm text-brand-ink-secondary">
                  A video ceremony without Union Council registration leaves you
                  without a NADRA MRC. Always ensure your Nikah Khawan files
                  Copy 4 so your marriage is recognized for passports and visas.
                </p>
                <ul className="mt-3 space-y-1.5 text-xs text-brand-ink-secondary">
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-brand-primary" />
                    <span>Signed Urdu Form II Nikah Nama</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-brand-primary" />
                    <span>NADRA Computerized MRC &amp; MoFA Attestation</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 rounded-2xl border border-brand-border bg-brand-surface-warm p-6">
              <Link
                href="/online-nikah"
                className="inline-flex items-center gap-2 rounded-full bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-primary-hover"
              >
                <span>Explore Online Nikah Service</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/resources/how-online-nikah-works-step-by-step"
                className="inline-flex items-center gap-2 rounded-full border border-brand-border-strong bg-brand-surface px-5 py-2.5 text-sm font-semibold text-brand-ink hover:border-brand-accent"
              >
                <span>Step-by-Step Online Nikah Process</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="border-t border-brand-border bg-brand-surface py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Frequently Asked Questions
            </h2>
            <div className="mt-6">
              <FaqAccordion items={ONLINE_VALIDITY_FAQS} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
