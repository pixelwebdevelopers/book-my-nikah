import Image from "next/image";
import Link from "next/link";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  breadcrumbs: BreadcrumbItem[];
  badge: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

export function PageHero({
  breadcrumbs,
  badge,
  title,
  description,
  imageSrc,
  imageAlt,
  primaryCta,
  secondaryCta,
}: PageHeroProps) {
  return (
    <section
      aria-labelledby="page-hero-heading"
      className="relative z-20 bg-brand-primary-deep pb-16 pt-8 text-brand-ink-on-dark sm:pb-24 sm:pt-14 lg:pb-28 lg:pt-16"
    >
      {/* Desktop Full-Bleed Background Image + Left Readability Gradient */}
      <div className="absolute inset-0 hidden overflow-hidden md:block">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover object-right"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(12,38,26,0.95) 0%, rgba(19,58,40,0.88) 38%, rgba(19,58,40,0.55) 54%, rgba(19,58,40,0.18) 72%)",
          }}
        />
      </div>

      {/* Mobile Seamless Background Image */}
      <div className="absolute inset-0 block overflow-hidden md:hidden">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(12,38,26,0.93) 0%, rgba(12,38,26,0.84) 45%, rgba(12,38,26,0.90) 80%, #0c261a 100%)",
          }}
        />
      </div>

      <div className="relative z-30 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="text-xs text-brand-ink-on-dark-muted"
          >
            {breadcrumbs.map((crumb, idx) => (
              <span key={crumb.label}>
                {idx > 0 ? <span className="mx-2">/</span> : null}
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-brand-ink-on-dark">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="font-medium text-brand-accent-light">
                    {crumb.label}
                  </span>
                )}
              </span>
            ))}
          </nav>

          {/* Gold Pill Badge */}
          <span className="mt-4 inline-flex items-center rounded-full bg-brand-accent px-4 py-1 text-xs font-semibold tracking-wide text-brand-ink-on-dark shadow-sm">
            {badge}
          </span>

          {/* Serif Headline */}
          <h1
            id="page-hero-heading"
            className="mt-4 font-serif text-3xl font-bold leading-[1.14] tracking-tight text-brand-ink-on-dark sm:text-5xl"
          >
            {title}
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-brand-ink-on-dark-muted sm:text-lg">
            {description}
          </p>

          {primaryCta || secondaryCta ? (
            <div className="mt-7 flex flex-wrap gap-3">
              {primaryCta ? (
                <a
                  href={primaryCta.href}
                  className="inline-flex items-center gap-2 rounded-full bg-brand-accent px-6 py-3 text-sm font-semibold text-brand-ink-on-dark shadow-sm transition-colors hover:bg-brand-accent-hover"
                >
                  {primaryCta.label}
                </a>
              ) : null}
              {secondaryCta ? (
                <a
                  href={secondaryCta.href}
                  className="inline-flex items-center gap-2 rounded-full border border-brand-accent-light/50 bg-brand-primary-deep/60 px-6 py-3 text-sm font-semibold text-brand-ink-on-dark transition-colors hover:border-brand-accent-light hover:bg-brand-primary"
                >
                  {secondaryCta.label}
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>

      {/* Signature Homepage Bottom Curve with Nested Emerald & Gold Crescents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="block h-12 w-full sm:h-20 lg:h-24"
        >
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
          <path
            d="M0,96 Q720,116 1440,96 L1440,120 L0,120 Z"
            fill="var(--color-brand-bg)"
          />
        </svg>
      </div>
    </section>
  );
}
