import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, Clock } from "lucide-react";
import { db } from "@/lib/db";
import { constructMetadata } from "@/lib/seo";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

export const metadata: Metadata = constructMetadata({
  title: "Nikah Guides & Resources",
  description:
    "Read practical guides on Traditional Nikah, Online Nikah, Court Marriage, Nikah Khawan verification, and NADRA Marriage Registration Certificates in Pakistan.",
  path: "/resources",
});

const PILLAR_GUIDES = [
  {
    slug: "/resources/nikah-nama-columns-13-to-19-guide",
    category: "Legal Contract",
    title: "Nikah Nama Columns 13 to 19 Explained (25-Column Guide)",
    description:
      "Detailed breakdown of Haq Mehr, special conditions, delegated divorce rights (Col 18), and 4-copy distribution under MFLO 1961.",
    image: "/images/resources/nikah-nama-guide.webp",
  },
  {
    slug: "/resources/nadra-mrc-registration-process",
    category: "NADRA & Union Council",
    title: "NADRA Marriage Registration Certificate (MRC) Guide",
    description:
      "Step-by-step Union Council & Cantonment Board filing, documents checklist, timelines, and MRC spelling corrections.",
    image: "/images/resources/nadra-mrc-guide.webp",
  },
  {
    slug: "/resources/mofa-attestation-nikah-nama-nadra-mrc",
    category: "Spouse Visas",
    title: "MoFA & Embassy Attestation for Nikah Nama & NADRA MRC",
    description:
      "Prepare your marriage documents for UK, UAE, Saudi, US, Canadian, and Schengen spouse visas with MoFA & embassy stamps.",
    image: "/images/resources/mofa-attestation-guide.webp",
  },
  {
    slug: "/resources/haq-mehr-types-and-legal-rights-pakistan",
    category: "Islamic & Legal Rights",
    title: "Haq Mehr in Islam & Pakistani Law (Prompt vs. Deferred)",
    description:
      "Compare Mu'ajjal vs. Ghair-Mu'ajjal Haq Mehr, gold/property entries in Columns 13–16, and legal enforceability.",
    image: "/images/resources/haq-mehr-guide.webp",
  },
  {
    slug: "/resources/court-marriage-fees-and-affidavit-pakistan",
    category: "Court Marriage",
    title: "Court Marriage Costs, Timeline & Free-Will Affidavit",
    description:
      "Transparent breakdown of same-day chamber execution, stamp-paper Affidavit of Free Will, and registration costs.",
    image: "/images/resources/court-fees-guide.webp",
  },
  {
    slug: "/resources/wakalat-nama-online-nikah-pakistan",
    category: "Online Nikah",
    title: "Wakalat Nama (Special Power of Attorney) for Online Nikah",
    description:
      "How overseas brides and grooms appoint a Wakeel in Pakistan and attest their Wakalat Nama at Embassies abroad.",
    image: "/images/resources/wakalat-nama-guide.webp",
  },
  {
    slug: "/resources/traditional-nikah-vs-court-marriage-vs-online-nikah",
    category: "Comparison Guide",
    title: "Traditional Nikah vs. Court Marriage vs. Online Nikah",
    description:
      "Side-by-side comparison of venue, witnesses, timing, privacy, and NADRA MRC eligibility under MFLO 1961.",
    image: "/images/service-traditional.webp",
  },
  {
    slug: "/resources/foreign-national-marrying-in-pakistan-guide",
    category: "International",
    title: "Foreign National Marrying in Pakistan: Complete Checklist",
    description:
      "Passport, visa, Single Status / Embassy NOC, Nikah Nama, NADRA MRC, and MoFA attestation steps for international couples.",
    image: "/images/resources/mofa-attestation-guide.webp",
  },
  {
    slug: "/resources/second-marriage-permission-pakistan-mflo",
    category: "MFLO Section 6",
    title: "Second Marriage Permission Under Section 6 of MFLO 1961",
    description:
      "Arbitration Council written permission, Nikah Nama Column 21, and statutory penalties explained.",
    image: "/images/service-court.webp",
  },
  {
    slug: "/resources/verify-nikah-khwan-union-council-license",
    category: "Verification",
    title: "How to Verify a Nikah Khawan's Union Council License",
    description:
      "4-point verification checklist and red flags to protect your marriage registration before signing.",
    image: "/images/nikah-khwans-hero.webp",
  },
  {
    slug: "/resources/documents-required-for-nikah-in-karachi",
    category: "Karachi Checklist",
    title: "Documents Required for Nikah in Karachi (2027 Checklist)",
    description:
      "Sindh 18+ age verification, CNICs, witnesses, Talaq Nama, Haq Mehr entries, and TMC/CBC filing requirements.",
    image: "/images/city-karachi.webp",
  },
  {
    slug: "/resources/is-online-nikah-valid-in-islam",
    category: "Online Nikah",
    title: "Is Online Nikah Valid in Islam? Shariah & Legal Rulings",
    description:
      "Majlis-e-Aqd, Wakeel proxy representation, witnesses, and MFLO 1961 legal registration explained.",
    image: "/images/service-online.webp",
  },
  {
    slug: "/resources/how-online-nikah-works-step-by-step",
    category: "Online Nikah",
    title: "How Online Nikah Works Step-by-Step in Pakistan",
    description:
      "6-step remote video Nikah workflow from document checks and Wakeel setup to NADRA MRC and MoFA delivery.",
    image: "/images/resources/wakalat-nama-guide.webp",
  },
  {
    slug: "/resources/best-mosques-for-nikah-in-karachi",
    category: "Karachi Venues",
    title: "Best Mosques for Nikah in Karachi: Permissions & Timings",
    description:
      "DHA, Clifton, PECHS, Gulshan, and North Nazimabad Masjid permissions, prayer windows, and registrar rules.",
    image: "/images/venues/nikah-mosque.webp",
  },
  {
    slug: "/resources/urgent-same-day-nikah-karachi",
    category: "Same-Day Karachi",
    title: "Urgent Same-Day Nikah Khawan in Karachi: Booking Guide",
    description:
      "Rapid doorstep dispatch, WhatsApp Form II pre-drafting, 18+ CNIC checks, and avoiding unregistered agents.",
    image: "/images/venues/nikah-home.webp",
  },
  {
    slug: "/resources/sunnah-of-masjid-nikah-etiquette",
    category: "Islamic Etiquette",
    title: "Sunnah of Masjid Nikah: Blessings, Hadith & Etiquette",
    description:
      "Prophetic traditions on simple Masjid Nikah, Khutbah-tul-Haajah, practical etiquette, and legal filing.",
    image: "/images/service-traditional.webp",
  },
];

async function ResourcesGrid() {
  let posts: Array<{
    id: number;
    slug: string;
    title: string;
    excerpt: string;
    coverImage: string | null;
    category: string;
    readTimeMinutes: number;
    publishedAt: Date;
  }> = [];

  try {
    posts = await db.blogPost.findMany({
      where: { isPublished: true },
      select: {
        id: true,
        slug: true,
        title: true,
        excerpt: true,
        coverImage: true,
        category: true,
        readTimeMinutes: true,
        publishedAt: true,
      },
      orderBy: { publishedAt: "desc" },
    });
  } catch {
    posts = [];
  }

  if (posts.length === 0) {
    return (
      <div className="rounded-3xl border border-brand-border bg-brand-surface p-12 text-center text-sm text-brand-ink-secondary">
        No articles published yet. Check back soon for Nikah &amp; Court
        Marriage guides.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <article
          key={post.id}
          className="group flex flex-col overflow-hidden rounded-2xl border border-brand-border bg-brand-surface shadow-xs transition-all hover:-translate-y-0.5 hover:border-brand-accent/70 hover:shadow-md"
        >
          <Link
            href={`/resources/${post.slug}`}
            className="relative block aspect-[16/10] w-full overflow-hidden bg-brand-surface-warm"
          >
            {post.coverImage ? (
              <Image
                src={post.coverImage}
                alt={post.title}
                fill
                unoptimized
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-brand-primary">
                <BookOpen className="h-8 w-8" />
              </div>
            )}
            <span className="absolute left-3 top-3 rounded-full bg-brand-surface/95 px-3 py-1 text-[11px] font-semibold text-brand-primary shadow-xs">
              {post.category}
            </span>
          </Link>

          <div className="flex flex-1 flex-col justify-between p-5">
            <div>
              <div className="flex items-center gap-3 text-xs text-brand-ink-muted">
                <span>
                  {new Date(post.publishedAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {post.readTimeMinutes} min read
                </span>
              </div>

              <h2 className="mt-2.5 font-serif text-lg font-bold leading-snug text-brand-ink group-hover:text-brand-primary">
                <Link href={`/resources/${post.slug}`}>{post.title}</Link>
              </h2>

              <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-brand-ink-secondary">
                {post.excerpt}
              </p>
            </div>

            <Link
              href={`/resources/${post.slug}`}
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-accent-ink hover:text-brand-primary"
            >
              <span>Read Article</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function ResourcesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-brand-bg text-brand-ink">
      <SiteHeader />

      <main className="flex-1 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-accent-ink hover:text-brand-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </Link>

          <div className="mt-5 max-w-2xl">
            <h1 className="font-serif text-3xl font-bold tracking-tight text-brand-ink sm:text-4xl">
              Nikah Guides &amp; Resources
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-brand-ink-secondary sm:text-base">
              Practical guides on Traditional Nikah, Online Nikah, Court
              Marriage, and official marriage registration across Pakistan.
            </p>
          </div>

          <div className="mt-10">
            <h2 className="font-serif text-xl font-bold text-brand-ink sm:text-2xl">
              Essential Legal &amp; Nikah Pillar Guides
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {PILLAR_GUIDES.map((guide) => (
                <article
                  key={guide.slug}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-brand-border bg-brand-surface shadow-xs transition-all hover:-translate-y-0.5 hover:border-brand-accent/70 hover:shadow-md"
                >
                  <Link
                    href={guide.slug}
                    className="relative block aspect-[16/10] w-full overflow-hidden bg-brand-surface-warm"
                  >
                    <Image
                      src={guide.image}
                      alt={guide.title}
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-brand-surface/95 px-3 py-1 text-[11px] font-semibold text-brand-primary shadow-xs">
                      {guide.category}
                    </span>
                  </Link>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="font-serif text-lg font-bold leading-snug text-brand-ink group-hover:text-brand-primary">
                        <Link href={guide.slug}>{guide.title}</Link>
                      </h3>
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-brand-ink-secondary">
                        {guide.description}
                      </p>
                    </div>
                    <Link
                      href={guide.slug}
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-accent-ink hover:text-brand-primary"
                    >
                      <span>Read Full Guide</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-14">
            <h2 className="font-serif text-xl font-bold text-brand-ink sm:text-2xl">
              Latest Articles
            </h2>
          </div>

          <div className="mt-5">
            <Suspense
              fallback={
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="h-80 animate-pulse rounded-2xl border border-brand-border bg-brand-surface"
                    />
                  ))}
                </div>
              }
            >
              <ResourcesGrid />
            </Suspense>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
