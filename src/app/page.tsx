import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  FileCheck2,
  Headphones,
  MapPin,
  PhoneCall,
  Scale,
  Search,
  ShieldCheck,
  Star,
  Users,
  Zap,
} from "lucide-react";
import { db } from "@/lib/db";
import { SERVICE_TYPE_META, type ServiceTypeKey } from "@/lib/nikah-khwan";
import {
  buildFeaturedKhwansSchema,
  buildHomeServicesAndFaqSchema,
  buildTestimonialsSchema,
  constructMetadata,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { HeroSearchBar } from "@/components/home/HeroSearchBar";
import { TrackedContactButtons } from "@/components/home/TrackedContactButtons";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import {
  TESTIMONIALS_ROW_1,
  TESTIMONIALS_ROW_2,
  TestimonialsMarquee,
} from "@/components/home/TestimonialsMarquee";
import { ServiceComparisonSection } from "@/components/home/ServiceComparisonSection";
import { LatestBlogsContent } from "@/components/home/LatestBlogsSection";

export const metadata: Metadata = constructMetadata({
  title: "Find Trusted Nikah Khwans Across Pakistan",
  description:
    "Find verified Nikah Khwans for Traditional Nikah, Online Nikah, and Court Marriage across Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, and Multan.",
  path: "/",
});

const SERVICES = [
  {
    title: "Traditional Nikah",
    description: "In-Person Ceremony with Experienced Nikah Khwan",
    image: "/images/service-traditional.jpg",
    alt: "Grand Pakistani mosque courtyard for Traditional Nikah ceremony",
    href: "/nikah-khwans?service=TRADITIONAL_NIKAH",
  },
  {
    title: "Online Nikah",
    description: "Get Your Nikah Done Online, Securely & Legally",
    image: "/images/service-online.jpg",
    alt: "Laptop displaying secure Online Nikah ceremony with Islamic scholar",
    href: "/nikah-khwans?service=ONLINE_NIKAH",
  },
  {
    title: "Court Marriage",
    description: "Register Your Marriage through Court",
    image: "/images/service-court.jpg",
    alt: "Judge gavel and legal marriage contract for Court Marriage registration",
    href: "/nikah-khwans?service=COURT_MARRIAGE",
  },
  {
    title: "Special Packages",
    description: "Tailored Packages for Your Convenience",
    image: "/images/service-packages.jpg",
    alt: "Gold wedding rings representing tailored Nikah packages",
    href: "/nikah-khwans",
  },
];

const FEATURED_CITIES = [
  {
    name: "Lahore",
    image: "/images/city-lahore.jpg",
    alt: "Badshahi Mosque in Lahore, Pakistan",
  },
  {
    name: "Karachi",
    image: "/images/city-karachi.jpg",
    alt: "Mazar-e-Quaid in Karachi, Pakistan",
  },
  {
    name: "Islamabad",
    image: "/images/city-islamabad.jpg",
    alt: "Shah Faisal Mosque in Islamabad, Pakistan",
  },
  {
    name: "Faisalabad",
    image: "/images/city-faisalabad.jpg",
    alt: "Ghanta Ghar Clock Tower in Faisalabad, Pakistan",
  },
];

const FAQS = [
  {
    question: "How do I book a verified Nikah Khwan on BookMyNikah?",
    answer:
      "Select your city and preferred service (Traditional Nikah, Online Nikah, or Court Marriage) above, compare verified profiles, and connect directly via Call or WhatsApp.",
  },
  {
    question: "Are Online Nikah ceremonies Shariah-compliant and legally valid?",
    answer:
      "Yes. Verified Nikah Khwans conduct online Nikah ceremonies following Islamic Shariah requirements with witnesses and official Nikah Nama documentation.",
  },
  {
    question:
      "What documents are required for Traditional Nikah or Court Marriage?",
    answer:
      "Typically valid CNICs of bride, groom, and witnesses, passport-sized photographs, and guardian details where applicable. Your chosen Nikah Khwan guides you step-by-step.",
  },
  {
    question: "How does BookMyNikah verify Nikah Khwans?",
    answer:
      "Every verified Nikah Khwan submits their CNIC, official Union Council Nikah Registrar license, and Islamic qualification certificates for review before receiving a Verified badge.",
  },
  {
    question: "Which cities in Pakistan does BookMyNikah cover?",
    answer:
      "BookMyNikah connects couples with verified Nikah Khwans across Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, and Multan.",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    icon: Search,
    title: "Select City & Service",
    description:
      "Choose your city and whether you need a Traditional Nikah, Online Nikah, or Court Marriage.",
  },
  {
    step: "02",
    icon: ShieldCheck,
    title: "Compare Verified Profiles",
    description:
      "Review experience, areas served, languages spoken, and verified credentials of each Nikah Khwan.",
  },
  {
    step: "03",
    icon: PhoneCall,
    title: "Call or WhatsApp Directly",
    description:
      "Connect directly with your chosen Nikah Khwan to confirm date, venue, and documentation.",
  },
];

const COMPLIANCE_PILLARS = [
  {
    icon: FileCheck2,
    title: "Union Council Registered",
    description:
      "Licensed Nikah Registrars authorized to issue official, NADRA-ready Nikah Nama documents.",
  },
  {
    icon: ShieldCheck,
    title: "Document-Verified Profiles",
    description:
      "CNIC, registrar license, and Islamic seminary certificates reviewed by our team.",
  },
  {
    icon: Scale,
    title: "Shariah & Legal Clarity",
    description:
      "Proper Ijab-o-Qubool, witness verification, and transparent legal guidance for court marriages.",
  },
  {
    icon: Award,
    title: "Experienced Scholars",
    description:
      "Bilingual Nikah Khwans fluent in Urdu, English, Arabic, and regional languages.",
  },
];

const SEO_CITIES = [
  "Lahore",
  "Karachi",
  "Islamabad",
  "Rawalpindi",
  "Faisalabad",
  "Multan",
];

const SEO_AREAS = [
  { label: "DHA Lahore", city: "Lahore" },
  { label: "Gulberg Lahore", city: "Lahore" },
  { label: "Clifton & DHA Karachi", city: "Karachi" },
  { label: "Gulshan-e-Iqbal Karachi", city: "Karachi" },
  { label: "F-7 & F-10 Islamabad", city: "Islamabad" },
  { label: "Bahria Town Rawalpindi", city: "Rawalpindi" },
  { label: "Peoples Colony Faisalabad", city: "Faisalabad" },
  { label: "Model Town Multan", city: "Multan" },
];

const DEFAULT_CITIES = [
  "Lahore",
  "Karachi",
  "Islamabad",
  "Rawalpindi",
  "Faisalabad",
  "Multan",
];

async function getDynamicCities() {
  try {
    const grouped = await db.nikahKhwan.groupBy({
      by: ["city"],
      where: { isActive: true },
    });
    const dbCities = grouped
      .map((row) => row.city.trim())
      .filter(Boolean);
    return Array.from(new Set([...DEFAULT_CITIES, ...dbCities]));
  } catch {
    return DEFAULT_CITIES;
  }
}

async function HeroSearchWithCities() {
  const cities = await getDynamicCities();
  return <HeroSearchBar cities={cities} />;
}

async function FeaturedNikahKhwansContent() {
  let featuredKhwans: Array<{
    id: number;
    slug: string;
    name: string;
    avatarUrl: string | null;
    city: string;
    area: string;
    experienceYears: number;
    languages: string | null;
    isVerified: boolean;
    services: Array<{ serviceType: string }>;
  }> = [];

  try {
    featuredKhwans = await db.nikahKhwan.findMany({
      where: { isActive: true },
      select: {
        id: true,
        slug: true,
        name: true,
        avatarUrl: true,
        city: true,
        area: true,
        experienceYears: true,
        languages: true,
        isVerified: true,
        services: {
          select: { serviceType: true },
        },
      },
      orderBy: [{ isVerified: "desc" }, { experienceYears: "desc" }],
      take: 4,
    });
  } catch {
    featuredKhwans = [];
  }

  if (featuredKhwans.length === 0) return null;

  return (
    <>
      <JsonLd data={buildFeaturedKhwansSchema(featuredKhwans)} />
      <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {featuredKhwans.map((nk) => (
          <article
            key={nk.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-brand-border bg-brand-surface shadow-xs transition-all hover:-translate-y-0.5 hover:border-brand-accent/70 hover:shadow-lg"
          >
            {/* Prominent Portrait Header */}
            <div className="relative h-36 w-full overflow-hidden bg-brand-surface-warm sm:h-52">
              {nk.avatarUrl ? (
                <Image
                  src={nk.avatarUrl}
                  alt={`${nk.name} — Nikah Khwan in ${nk.city}`}
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-2xl font-bold text-brand-primary">
                  {nk.name.slice(0, 2).toUpperCase()}
                </div>
              )}
              <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-full bg-brand-surface/95 px-2.5 py-0.5 text-[10px] font-semibold text-brand-primary shadow-xs sm:right-3 sm:top-3 sm:py-1 sm:text-[11px]">
                <MapPin
                  size={12}
                  className="h-3 w-3 text-brand-accent sm:h-3.5 sm:w-3.5"
                />
                <span>{nk.city}</span>
              </span>
            </div>

            {/* Card Body */}
            <div className="flex flex-1 flex-col justify-between p-3 sm:p-5">
              <div>
                <h3 className="font-serif text-sm font-bold leading-snug text-brand-ink sm:text-lg">
                  {nk.name}
                </h3>

                <div className="mt-1.5 flex flex-wrap items-center justify-between gap-1 text-[11px] text-brand-ink-secondary sm:text-xs">
                  {nk.isVerified ? (
                    <span className="inline-flex items-center gap-1 font-medium text-brand-primary">
                      <CheckCircle2
                        size={12}
                        className="h-3 w-3 shrink-0 text-brand-whatsapp sm:h-3.5 sm:w-3.5"
                      />
                      <span>Verified</span>
                    </span>
                  ) : (
                    <span />
                  )}
                  <span className="tabular-nums">
                    {nk.experienceYears}+ yrs exp
                  </span>
                </div>

                {nk.languages ? (
                  <p className="mt-1.5 hidden text-xs text-brand-ink-muted sm:block">
                    {nk.languages}
                  </p>
                ) : null}

                <div className="mt-2.5 flex flex-wrap gap-1 sm:mt-3.5 sm:gap-1.5">
                  {nk.services.map((s) => (
                    <span
                      key={s.serviceType}
                      className="rounded-full border border-brand-border bg-brand-bg px-2 py-0.5 text-[10px] font-medium text-brand-primary sm:px-2.5 sm:text-[11px]"
                    >
                      {SERVICE_TYPE_META[s.serviceType as ServiceTypeKey]
                        ?.label || s.serviceType}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-3 border-t border-brand-border pt-3 sm:mt-5 sm:pt-4">
                <TrackedContactButtons nikahKhwanId={nk.id} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

export default function HomePage() {

  return (
    <div className="flex min-h-screen flex-col bg-brand-bg text-brand-ink">
      <JsonLd data={buildHomeServicesAndFaqSchema()} />
      <SiteHeader />

      <main className="flex-1">
        {/* Curved Hero Section */}
        <section
          aria-labelledby="hero-heading"
          className="relative z-30 bg-brand-primary-deep pb-16 pt-8 sm:pb-24 sm:pt-14 lg:pb-28 lg:pt-16"
        >
          {/* Desktop Hero Background Image */}
          <div className="absolute inset-0 hidden overflow-hidden md:block">
            <Image
              src="/images/hero-desktop.webp"
              alt="Pakistani groom and bride signing Nikah Nama at a traditional ceremony"
              fill
              priority
              unoptimized
              sizes="100vw"
              className="object-cover object-right"
            />
            {/* Left-side readability overlay */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(12,38,26,0.94) 0%, rgba(19,58,40,0.85) 35%, rgba(19,58,40,0.50) 48%, rgba(19,58,40,0) 60%)",
              }}
            />
          </div>

          {/* Content container sits above background (z-0) and bottom SVG curve (z-10) */}
          <div className="relative z-30 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <div className="relative -mx-4 -mt-8 px-4 pt-8 sm:-mx-6 sm:-mt-14 sm:px-6 sm:pt-14 md:static md:mx-0 md:mt-0 md:px-0 md:pt-0">
                <div className="absolute inset-0 block overflow-hidden md:hidden">
                  <Image
                    src="/images/hero-mobile.jpg"
                    alt="Pakistani groom and bride signing Nikah Nama at a traditional ceremony"
                    fill
                    priority
                    unoptimized
                    sizes="100vw"
                    className="object-cover object-bottom"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(12,38,26,0.96) 0%, rgba(12,38,26,0.90) 32%, rgba(12,38,26,0.50) 44%, rgba(12,38,26,0) 54%, rgba(12,38,26,0) 70%, rgba(12,38,26,0.55) 84%, rgba(12,38,26,0.92) 94%, #0c261a 100%)",
                    }}
                  />
                </div>

                <div className="relative z-10">
                  <span className="inline-flex items-center rounded-full bg-brand-accent px-4 py-1 text-xs font-semibold tracking-wide text-brand-ink-on-dark shadow-sm">
                    Pakistan&apos;s Premier Nikah Services Platform
                  </span>

                  <h1
                    id="hero-heading"
                    className="mt-4 font-serif text-4xl font-bold leading-[1.12] tracking-tight text-brand-ink-on-dark sm:text-5xl lg:text-[54px]"
                  >
                    Your Perfect Nikah,
                    <br />
                    Just a Click Away
                  </h1>

                  <p className="mt-4 max-w-xl text-base leading-relaxed text-brand-ink-on-dark-muted sm:text-lg">
                    Find trusted Nikah Khwans, book online, and make your
                    special day hassle-free across Pakistan.
                  </p>

                  {/* Mobile spacer revealing the full couple below the subtitle */}
                  <div className="h-[380px] sm:h-[440px] md:hidden" aria-hidden="true" />
                </div>
              </div>

              {/* Search Bar: starts right below where the mobile hero image ends */}
              <Suspense fallback={<HeroSearchBar cities={DEFAULT_CITIES} />}>
                <HeroSearchWithCities />
              </Suspense>

              {/* Trust Indicators */}
              <div className="mx-auto mt-7 grid w-fit grid-cols-2 justify-items-start gap-x-8 gap-y-4 sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:justify-center sm:gap-8 md:mx-0 md:justify-start">
                <div className="flex items-center gap-3 text-left">
                  <ShieldCheck className="h-7 w-7 shrink-0 text-brand-accent-light" />
                  <span className="text-xs font-medium leading-tight text-brand-ink-on-dark-muted sm:text-[13px]">
                    <span className="block font-semibold text-brand-ink-on-dark">
                      Verified
                    </span>
                    Nikah Khwans
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <Star className="h-7 w-7 shrink-0 text-brand-accent-light" />
                  <span className="text-xs font-medium leading-tight text-brand-ink-on-dark-muted sm:text-[13px]">
                    <span className="block font-semibold text-brand-ink-on-dark">
                      Real Reviews
                    </span>
                    &amp; Ratings
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <Headphones className="h-7 w-7 shrink-0 text-brand-accent-light" />
                  <span className="text-xs font-medium leading-tight text-brand-ink-on-dark-muted sm:text-[13px]">
                    <span className="block font-semibold text-brand-ink-on-dark">
                      Dedicated
                    </span>
                    Support
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <Zap className="h-7 w-7 shrink-0 text-brand-accent-light" />
                  <span className="text-xs font-medium leading-tight text-brand-ink-on-dark-muted sm:text-[13px]">
                    <span className="block font-semibold text-brand-ink-on-dark">
                      Instant
                    </span>
                    Booking
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Organic Curved Bottom Edge with Nested Bottom-Right Curves */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 overflow-hidden leading-none"
          >
            <svg
              viewBox="0 0 1440 120"
              preserveAspectRatio="none"
              className="block h-16 w-full sm:h-24 lg:h-28"
            >
              {/* First (taller) curve: starts up on right edge, curves down toward the left */}
              <path
                d="M1440,20 C1310,34 1190,68 1090,112 L1440,112 Z"
                fill="var(--color-brand-primary)"
              />
              <path
                d="M1440,20 C1310,34 1190,68 1090,112"
                fill="none"
                stroke="var(--color-brand-accent-light)"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Second (lower) curve: starts from less height on right edge, curves down toward the left */}
              <path
                d="M1440,58 C1345,66 1260,86 1195,112 L1440,112 Z"
                fill="var(--color-brand-primary-deep)"
              />
              <path
                d="M1440,58 C1345,66 1260,86 1195,112"
                fill="none"
                stroke="var(--color-brand-accent)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* Gentle full-width warm ivory bottom edge */}
              <path
                d="M0,96 Q720,116 1440,96 L1440,120 L0,120 Z"
                fill="var(--color-brand-bg)"
              />
            </svg>
          </div>
        </section>

        {/* Our Services Section */}
        <section
          id="services"
          aria-labelledby="services-heading"
          className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
        >
          <div className="flex flex-col items-center text-center">
            <div className="flex w-full max-w-xl items-center gap-4">
              <span className="h-px flex-1 bg-brand-border-strong" />
              <h2
                id="services-heading"
                className="font-serif text-3xl font-bold tracking-tight text-brand-ink sm:text-4xl"
              >
                Our Services
              </h2>
              <span className="h-px flex-1 bg-brand-border-strong" />
            </div>
            <p className="mt-2 text-sm text-brand-ink-secondary sm:text-base">
              Complete Nikah Solutions Under One Roof
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service) => (
              <article
                key={service.title}
                className="group flex overflow-hidden rounded-2xl border border-brand-border bg-brand-surface p-3 shadow-xs transition-all hover:-translate-y-0.5 hover:border-brand-accent/60 hover:shadow-md"
              >
                <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-xl bg-brand-surface-warm">
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    sizes="(max-width: 640px) 112px, 120px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="ml-3.5 flex min-w-0 flex-1 flex-col justify-between py-0.5">
                  <div>
                    <h3 className="font-serif text-base font-bold leading-snug text-brand-ink">
                      {service.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-brand-ink-secondary">
                      {service.description}
                    </p>
                  </div>
                  <Link
                    href={service.href}
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-brand-accent-ink transition-colors hover:text-brand-primary"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Cities & Reviews Split Section */}
        <section
          id="cities"
          aria-labelledby="cities-heading"
          className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8 lg:pb-18"
        >
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Dark Emerald City Showcase */}
            <div className="rounded-3xl bg-brand-primary p-6 text-brand-ink-on-dark shadow-sm sm:p-8 lg:col-span-9">
              <div className="flex flex-col gap-6 xl:flex-row xl:items-center">
                <div className="xl:w-64 xl:shrink-0">
                  <h2
                    id="cities-heading"
                    className="font-serif text-2xl font-bold leading-tight sm:text-3xl"
                  >
                    Find Trusted
                    <br />
                    Nikah Khwans Near You
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-brand-ink-on-dark-muted">
                    Explore verified professionals in major cities across
                    Pakistan.
                  </p>
                  <Link
                    href="/nikah-khwans"
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-accent-light px-5 py-2.5 text-xs font-semibold text-brand-primary-deep transition-colors hover:bg-brand-accent hover:text-brand-ink-on-dark sm:text-sm"
                  >
                    <span>Browse All Nikah Khwans</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-4">
                  {FEATURED_CITIES.map((city) => (
                    <Link
                      key={city.name}
                      href={`/nikah-khwans?city=${encodeURIComponent(city.name)}`}
                      className="group relative aspect-[4/4.3] overflow-hidden rounded-2xl border border-brand-primary-hover bg-brand-primary-deep"
                    >
                      <Image
                        src={city.image}
                        alt={city.alt}
                        fill
                        sizes="(max-width: 640px) 45vw, (max-width: 1024px) 22vw, 180px"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0c261a]/95 via-[#0c261a]/30 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-3 text-center">
                        <div className="inline-flex items-center justify-center gap-1 text-sm font-semibold text-brand-ink-on-dark">
                          <MapPin className="h-3.5 w-3.5 text-brand-accent-light" />
                          <span>{city.name}</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Warm Sand Reviews Card */}
            <aside
              id="reviews"
              aria-labelledby="reviews-heading"
              className="flex flex-col items-center justify-center rounded-3xl border border-brand-border bg-brand-surface-warm p-6 text-center sm:p-7 lg:col-span-3"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-accent-soft text-brand-accent-ink">
                  <Users className="h-5 w-5" />
                </div>
                <h2
                  id="reviews-heading"
                  className="text-left font-serif text-lg font-bold leading-snug text-brand-ink"
                >
                  Join Thousands of Happy Couples
                </h2>
              </div>

              <div className="mt-4 flex items-center justify-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-brand-rating text-brand-rating"
                  />
                ))}
                <span className="ml-1.5 text-sm font-bold tabular-nums text-brand-ink">
                  4.9/5
                </span>
              </div>

              <blockquote className="mt-3 text-sm italic leading-relaxed text-brand-ink-secondary">
                &ldquo;BookMyNikah made our special day even more
                memorable!&rdquo;
              </blockquote>
              <p className="mt-2 text-xs font-semibold text-brand-ink">
                &ndash; Ayesha &amp; Umair, Lahore
              </p>
            </aside>
          </div>
        </section>

        {/* Featured Verified Nikah Khwans (Live from MySQL) */}
        <section
          id="featured-nikah-khwans"
          aria-labelledby="featured-heading"
          className="relative overflow-hidden border-t border-brand-border bg-brand-bg py-14 lg:py-18"
        >
          {/* Desktop Background */}
          <Image
            src="/images/compliance-bg.webp"
            alt=""
            fill
            unoptimized
            sizes="100vw"
            className="hidden object-cover object-bottom md:block"
          />
          {/* Mobile Bottom-Anchored Full-Width Background */}
          <Image
            src="/images/compliance-bg.webp"
            alt=""
            width={1440}
            height={480}
            unoptimized
            className="pointer-events-none absolute inset-x-0 bottom-0 h-auto w-full md:hidden"
          />
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2
                  id="featured-heading"
                  className="font-serif text-2xl font-bold tracking-tight text-brand-ink sm:text-3xl"
                >
                  Featured Verified Nikah Khwans
                </h2>
                <p className="mt-1.5 text-sm text-brand-ink-secondary">
                  Experienced, document-verified Nikah Khwans available across
                  Pakistan.
                </p>
              </div>
              <Link
                href="/nikah-khwans"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-accent-ink hover:text-brand-primary"
              >
                <span>View All Nikah Khwans</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <Suspense
              fallback={
                <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
                  {[0, 1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="h-80 animate-pulse rounded-2xl border border-brand-border bg-brand-surface"
                    />
                  ))}
                </div>
              }
            >
              <FeaturedNikahKhwansContent />
            </Suspense>
          </div>
        </section>

        {/* How Book My Nikah Works */}
        <section
          aria-labelledby="how-it-works-heading"
          className="border-t border-brand-border bg-brand-surface py-14 lg:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <div className="flex items-center justify-center gap-4">
                <span className="h-px w-12 bg-brand-border-strong" />
                <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
                  Simple Process
                </span>
                <span className="h-px w-12 bg-brand-border-strong" />
              </div>
              <h2
                id="how-it-works-heading"
                className="mt-2 font-serif text-3xl font-bold tracking-tight text-brand-ink sm:text-4xl"
              >
                How Book My Nikah Works
              </h2>
              <p className="mt-2.5 text-sm text-brand-ink-secondary sm:text-base">
                Book a verified Nikah Khwan in three simple steps
              </p>
            </div>

            <div className="relative mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {HOW_IT_WORKS.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.step}
                    className="relative flex flex-col rounded-2xl border border-brand-border bg-brand-bg p-6 shadow-xs transition-all hover:border-brand-accent/60 hover:shadow-md sm:p-7"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-primary text-brand-accent-light">
                        <Icon size={20} className="h-5 w-5" />
                      </div>
                      <span className="font-serif text-2xl font-bold tabular-nums text-brand-border-strong">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="mt-5 font-serif text-lg font-bold text-brand-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-brand-ink-secondary">
                      {item.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Why Choose Verified Nikah Khwans (E-E-A-T & Legal Compliance) */}
        <section
          aria-labelledby="compliance-heading"
          className="border-t border-brand-border bg-brand-surface-warm py-14 lg:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2
                id="compliance-heading"
                className="font-serif text-3xl font-bold tracking-tight text-brand-ink sm:text-4xl"
              >
                Verified Nikah Khwans &amp; Legal Nikah Nama Registration
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-brand-ink-secondary sm:text-base">
                Every verified registrar is reviewed for Union Council
                licensing, proper documentation, and Shariah compliance across
                Traditional, Online, and Court Marriage ceremonies.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {COMPLIANCE_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <article
                    key={pillar.title}
                    className="flex flex-col rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-accent-soft text-brand-accent-ink">
                      <Icon size={20} className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-serif text-lg font-bold text-brand-ink">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-brand-ink-secondary">
                      {pillar.description}
                    </p>
                  </article>
                );
              })}
            </div>

            <div className="mt-9 text-center">
              <Link
                href="/nikah-khwans"
                className="inline-flex items-center gap-2 rounded-full bg-brand-primary px-7 py-3 text-sm font-semibold text-brand-ink-on-dark shadow-sm transition-colors hover:bg-brand-primary-hover"
              >
                <span>Find a Verified Nikah Khwan</span>
                <ArrowRight size={16} className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Cities & Areas Covered (SEO Internal Link Directory) */}
        <section
          aria-labelledby="coverage-heading"
          className="border-t border-brand-border bg-brand-bg py-14 lg:py-18"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2
                  id="coverage-heading"
                  className="font-serif text-3xl font-bold tracking-tight text-brand-ink sm:text-4xl"
                >
                  Nikah Khwans Across Pakistan
                </h2>
                <p className="mt-1.5 text-sm text-brand-ink-secondary sm:text-base">
                  Browse verified Nikah registrars by city and neighborhood
                </p>
              </div>
              <Link
                href="/nikah-khwans"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-accent-ink hover:text-brand-primary"
              >
                <span>Explore Full Directory</span>
                <ArrowRight size={16} className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
              {SEO_CITIES.map((city) => (
                <Link
                  key={city}
                  href={`/nikah-khwans?city=${encodeURIComponent(city)}`}
                  className="group flex items-center justify-between rounded-xl border border-brand-border bg-brand-surface px-4 py-3.5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-brand-accent hover:shadow-sm"
                >
                  <div className="flex items-center gap-2.5">
                    <MapPin
                      size={16}
                      className="h-4 w-4 shrink-0 text-brand-accent"
                    />
                    <span className="text-sm font-semibold text-brand-ink">
                      {city}
                    </span>
                  </div>
                  <ArrowRight
                    size={14}
                    className="h-3.5 w-3.5 shrink-0 text-brand-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:text-brand-primary"
                  />
                </Link>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-brand-border bg-brand-surface p-5 sm:p-6">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-brand-accent-ink">
                Popular Neighborhoods &amp; Sectors
              </h3>
              <div className="mt-3.5 flex flex-wrap gap-2.5">
                {SEO_AREAS.map((area) => (
                  <Link
                    key={area.label}
                    href={`/nikah-khwans?city=${encodeURIComponent(area.city)}`}
                    className="rounded-full border border-brand-border bg-brand-bg px-4 py-1.5 text-xs font-medium text-brand-ink-secondary transition-colors hover:border-brand-accent hover:bg-brand-accent-soft hover:text-brand-ink"
                  >
                    {area.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Traditional vs Online vs Court Marriage Comparison */}
        <ServiceComparisonSection />

        {/* Dual-Row Couple Testimonials Marquee */}
        <section
          aria-labelledby="testimonials-heading"
          className="border-t border-brand-border bg-brand-surface-warm py-14 lg:py-18"
        >
          <JsonLd
            data={buildTestimonialsSchema([
              ...TESTIMONIALS_ROW_1,
              ...TESTIMONIALS_ROW_2,
            ])}
          />
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <div className="flex items-center justify-center gap-4">
                <span className="h-px w-12 bg-brand-border-strong" />
                <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
                  Trusted by Families
                </span>
                <span className="h-px w-12 bg-brand-border-strong" />
              </div>
              <h2
                id="testimonials-heading"
                className="mt-2 font-serif text-3xl font-bold tracking-tight text-brand-ink sm:text-4xl"
              >
                Stories from Happy Couples
              </h2>
              <p className="mt-2 text-sm text-brand-ink-secondary sm:text-base">
                Real experiences from families who booked Traditional Nikah,
                Online Nikah, and Court Marriage across Pakistan
              </p>
            </div>
          </div>

          <div className="mt-10">
            <TestimonialsMarquee />
          </div>
        </section>

        {/* SEO & AEO Interactive Accordion FAQ */}
        <section
          id="faq"
          aria-labelledby="faq-heading"
          className="border-t border-brand-border bg-brand-surface py-12 lg:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2
                id="faq-heading"
                className="font-serif text-2xl font-bold tracking-tight text-brand-ink sm:text-3xl"
              >
                Frequently Asked Questions
              </h2>
              <p className="mt-2 text-sm text-brand-ink-secondary">
                Everything you need to know about booking a verified Nikah Khwan
                in Pakistan
              </p>
            </div>

            <div className="mt-8">
              <FaqAccordion items={FAQS} />
            </div>
          </div>
        </section>

        {/* Latest Blogs & Nikah Guides (Mobile Peek Slider + Desktop Grid) */}
        <section
          id="latest-blogs"
          aria-labelledby="blogs-heading"
          className="border-t border-brand-border bg-brand-bg py-14 lg:py-18"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2
                  id="blogs-heading"
                  className="font-serif text-3xl font-bold tracking-tight text-brand-ink sm:text-4xl"
                >
                  Latest Nikah Guides &amp; Resources
                </h2>
                <p className="mt-1.5 text-sm text-brand-ink-secondary sm:text-base">
                  Practical articles on Online Nikah, Court Marriage, and Nikah
                  Nama verification
                </p>
              </div>
              <Link
                href="/resources"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-accent-ink hover:text-brand-primary"
              >
                <span>View All Articles</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <Suspense
              fallback={
                <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="h-80 animate-pulse rounded-2xl border border-brand-border bg-brand-surface"
                    />
                  ))}
                </div>
              }
            >
              <LatestBlogsContent />
            </Suspense>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
