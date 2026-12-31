import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileText, Globe, Video } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  buildBreadcrumbSchema,
  buildHowToSchema,
  constructMetadata,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHero } from "@/components/layout/PageHero";
import { AeoSummaryTable } from "@/components/services/AeoSummaryTable";
import { FaqAccordion } from "@/components/home/FaqAccordion";

export const metadata: Metadata = constructMetadata({
  title: "How Online Nikah Works Step-by-Step in Pakistan (2027 Guide)",
  description:
    "Follow the complete 6-step Online Nikah procedure in Pakistan: CNIC/passport checks, Wakeel appointment, Google Meet/Zoom Ijab-o-Qabool, Union Council filing, and NADRA MRC courier.",
  path: "/resources/how-online-nikah-works-step-by-step",
  type: "article",
  keywords: [
    "How Online Nikah works",
    "Online Nikah procedure Pakistan 2027",
    "Online Nikah step by step guide",
    "Remote video Nikah registration",
    "Online Nikah NADRA MRC courier",
  ],
});

const STEPS = [
  {
    step: "01",
    name: "Share CNICs, Passports & Marital Status Proofs",
    text: "Send clear scans of both spouses' CNICs/passports, parent names, Haq Mehr amount, and any divorce/death certificate via WhatsApp so the Nikah Khawan can pre-draft Form II.",
  },
  {
    step: "02",
    name: "Appoint a Wakeel (If Overseas)",
    text: "If either spouse is abroad, appoint a trusted local Wakeel (or arrange embassy-attested Wakalat Nama) so Shariah representation and local signatures are handled smoothly.",
  },
  {
    step: "03",
    name: "Schedule the Live Video Assembly",
    text: "Confirm a convenient time across time zones (UK, UAE, Saudi Arabia, USA, Canada, or Pakistan) on Google Meet, Zoom, or WhatsApp Video.",
  },
  {
    step: "04",
    name: "Khutbah, Ijab-o-Qabool & Live Witnessing",
    text: "The licensed Nikah Khawan verifies identities on video, recites the Nikah Khutbah, and takes clear Ijab-o-Qabool in front of two adult Muslim witnesses.",
  },
  {
    step: "05",
    name: "Sign Nikah Nama Form II & File at Union Council",
    text: "The Wakeel and witnesses sign the bound Nikah register; Copy 4 is submitted to the Union Council or Cantonment Board for official NADRA CRMS entry.",
  },
  {
    step: "06",
    name: "Receive NADRA MRC & MoFA Attestation",
    text: "Once issued, your NADRA Marriage Registration Certificate and attested Nikah Nama can be couriered internationally via DHL/TCS for visa filing.",
  },
];

const TIMELINE_ROWS = [
  {
    label: "Document Review & Pre-Drafting",
    value: "Same day (within hours of sharing CNIC/passport scans)",
  },
  {
    label: "Live Video Nikah Ceremony",
    value: "20–30 minutes via Google Meet, Zoom, or WhatsApp Video",
  },
  {
    label: "Signed Nikah Nama (Urdu Form II)",
    value: "Same day scan; physical copy dispatched immediately",
  },
  {
    label: "NADRA Marriage Registration Certificate",
    value: "Typically 3–7 working days depending on Union Council",
  },
  {
    label: "MoFA Attestation (Optional)",
    value: "Additional 2–5 working days after NADRA MRC issuance",
  },
];

const DOCUMENTS_NEEDED = [
  "Clear scans of Bride & Groom CNICs, NICOPs, or Passports (18+)",
  "Father/Wali details and CNIC copies for both families",
  "Two adult Muslim witnesses in Pakistan with valid CNICs",
  "Agreed Haq Mehr (prompt & deferred) and any Column 17–19 conditions",
  "Wakalat Nama / Wakeel CNIC if one or both spouses are overseas",
  "Divorce Effectiveness Certificate or Death Certificate (if previously married)",
];

const PROCESS_FAQS = [
  {
    question: "How long does the complete Online Nikah process take?",
    answer:
      "The ceremony itself can be arranged the same day or within 24 hours once documents are verified. Official NADRA MRC issuance typically takes 3–7 working days after Union Council filing.",
  },
  {
    question: "Which video platform is best for Online Nikah?",
    answer:
      "Google Meet and Zoom are ideal because multiple family members across countries can join simultaneously with stable audio, while WhatsApp Video works well for smaller assemblies.",
  },
  {
    question: "Can family members from other countries watch the Online Nikah live?",
    answer:
      "Yes. You can invite parents and relatives from anywhere in the world onto the same video link to witness the Khutbah and offer prayers.",
  },
  {
    question: "Do I still get an original physical Nikah Nama and NADRA MRC?",
    answer:
      "Yes. Digital scans are shared immediately after registration, and the original stamped Nikah Nama and NADRA MRC are delivered to your Pakistani address or couriered overseas.",
  },
  {
    question: "What if both bride and groom are overseas and neither is in Pakistan?",
    answer:
      "Both spouses can appoint authorized Wakeels in Pakistan (or one relative represents the assembly) with valid Wakalat Namas so the ceremony is solemnized and registered legally in Pakistan.",
  },
  {
    question: "Are the NADRA MRC and MoFA fees included in the ceremony fee?",
    answer:
      "Government Union Council, NADRA MRC, and MoFA attestation charges are separate statutory/processing items from the Nikah Khawan's ceremony fee—always confirm an itemized breakdown upfront.",
  },
];

export default function HowOnlineNikahWorksPage() {
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Resources", path: "/resources" },
    {
      name: "How Online Nikah Works Step-by-Step",
      path: "/resources/how-online-nikah-works-step-by-step",
    },
  ]);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "How Online Nikah Works Step-by-Step in Pakistan (2027 Guide)",
    description:
      "6-step guide to arranging a Shariah-compliant, legally registered Online Nikah in Pakistan with NADRA MRC delivery.",
    author: { "@type": "Organization", name: siteConfig.name },
    publisher: { "@type": "Organization", name: siteConfig.name },
    mainEntityOfPage: `${siteConfig.url}/resources/how-online-nikah-works-step-by-step`,
  };

  const howToSchema = buildHowToSchema({
    name: "How to Complete an Online Nikah in Pakistan",
    description:
      "Step-by-step Online Nikah booking, video solemnization, and NADRA marriage registration workflow.",
    steps: STEPS.map((s) => ({ name: s.name, text: s.text })),
  });

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: PROCESS_FAQS.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <div className="min-h-screen bg-brand-bg text-brand-ink">
      <JsonLd data={[breadcrumb, articleSchema, howToSchema, faqSchema]} />
      <SiteHeader />

      <main>
        <PageHero
          badge="Step-by-Step Procedure · 2027"
          title="How Online Nikah Works Step-by-Step in Pakistan"
          description="From document verification and Wakeel appointment to live video Ijab-o-Qabool and official NADRA Marriage Registration Certificate delivery."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Resources", href: "/resources" },
            { label: "How Online Nikah Works" },
          ]}
          imageSrc="/images/resources/online-nikah-step-by-step.jpg"
          imageAlt="Official Wakalat Nama and Nikah documentation for Online Nikah in Pakistan"
          primaryCta={{ label: "Book Online Nikah", href: "/online-nikah" }}
          secondaryCta={{
            label: "Shariah Validity Guide",
            href: "/resources/is-online-nikah-valid-in-islam",
          }}
        />

        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 sm:p-8">
              <div className="flex items-center gap-2 text-brand-primary">
                <Video className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Remote Ceremony Workflow
                </span>
              </div>
              <h2 className="mt-2 font-serif text-2xl font-bold text-brand-ink">
                6-Step Online Nikah Process
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {STEPS.map((s) => (
                  <div
                    key={s.step}
                    className="rounded-xl border border-brand-border bg-brand-bg p-5"
                  >
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-accent-ink">
                      Step {s.step}
                    </span>
                    <h3 className="mt-1 font-serif text-base font-bold text-brand-ink">
                      {s.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-brand-ink-secondary">
                      {s.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <AeoSummaryTable
              headingId="online-nikah-timeline"
              eyebrow="Estimated Timeline"
              title="Typical Online Nikah Timeline"
              directAnswer="Online Nikah ceremonies can be solemnized the same day after document verification, while Union Council entry and NADRA MRC issuance typically take 3–7 working days."
              rows={TIMELINE_ROWS}
            />

            {/* Documents Checklist */}
            <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 sm:p-8">
              <div className="flex items-center gap-2 text-brand-primary">
                <FileText className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Preparation Checklist
                </span>
              </div>
              <h2 className="mt-2 font-serif text-2xl font-bold text-brand-ink">
                What to Send Before Your Video Call
              </h2>
              <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm text-brand-ink-secondary sm:grid-cols-2">
                {DOCUMENTS_NEEDED.map((doc) => (
                  <li key={doc} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Country Guides */}
            <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 sm:p-8">
              <div className="flex items-center gap-2 text-brand-primary">
                <Globe className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Country-Specific Guides
                </span>
              </div>
              <h2 className="mt-2 font-serif text-xl font-bold text-brand-ink">
                Book Online Nikah From Abroad
              </h2>
              <div className="mt-4 flex flex-wrap gap-2.5 text-xs font-semibold">
                {[
                  { label: "United Kingdom (UK)", href: "/online-nikah/uk" },
                  { label: "United Arab Emirates (UAE)", href: "/online-nikah/uae" },
                  { label: "Saudi Arabia (KSA)", href: "/online-nikah/saudi-arabia" },
                  { label: "United States (USA)", href: "/online-nikah/usa" },
                  { label: "Canada", href: "/online-nikah/canada" },
                ].map((c) => (
                  <Link
                    key={c.href}
                    href={c.href}
                    className="rounded-full border border-brand-border bg-brand-bg px-4 py-2 text-brand-ink hover:border-brand-accent hover:text-brand-primary"
                  >
                    {c.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 rounded-2xl border border-brand-border bg-brand-surface-warm p-6">
              <Link
                href="/online-nikah"
                className="inline-flex items-center gap-2 rounded-full bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-primary-hover"
              >
                <span>Start Your Online Nikah Booking</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/resources/mofa-attestation-nikah-nama-nadra-mrc"
                className="inline-flex items-center gap-2 rounded-full border border-brand-border-strong bg-brand-surface px-5 py-2.5 text-sm font-semibold text-brand-ink hover:border-brand-accent"
              >
                <span>MoFA Attestation Guide</span>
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
              <FaqAccordion items={PROCESS_FAQS} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
