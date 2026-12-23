import Link from "next/link";
import { ArrowRight, CheckCircle2, Mail, MapPin, Star } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-brand-primary-deep text-brand-ink-on-dark">
      {/* Subtle Top Gold Accent Hairline */}
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-brand-primary via-brand-accent to-brand-primary"
      />

      <div className="mx-auto max-w-7xl px-4 pb-10 pt-12 sm:px-6 lg:px-8 lg:pt-14">
        {/* Modern Pre-Footer Banner */}
        <div className="mb-12 flex flex-col items-start justify-between gap-6 rounded-3xl border border-brand-primary-hover bg-brand-primary p-6 shadow-lg sm:flex-row sm:items-center sm:p-8">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary-deep/70 px-3 py-1 text-xs font-medium text-brand-accent-light">
              <Star className="h-3.5 w-3.5 fill-brand-rating text-brand-rating" />
              <span>4.9/5 Rated by Thousands of Couples</span>
            </div>
            <h2 className="mt-3 font-serif text-2xl font-bold tracking-tight text-brand-ink-on-dark sm:text-3xl">
              Ready to Book Your Nikah Ceremony?
            </h2>
            <p className="mt-1.5 text-sm text-brand-ink-on-dark-muted">
              Connect with verified Nikah Khwans for Traditional Nikah, Online
              Nikah, or Court Marriage across Pakistan.
            </p>
          </div>
          <Link
            href="/nikah-khwans"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-accent-light px-6 py-3 text-sm font-semibold text-brand-primary-deep shadow-sm transition-all hover:bg-brand-accent hover:text-brand-ink-on-dark"
          >
            <span>Explore Nikah Khwans</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" aria-label={`${siteConfig.name} home`}>
              <BrandLogo
                variant="full"
                surface="dark"
                size="lg"
                className="h-11 w-auto"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-brand-ink-on-dark-muted">
              {siteConfig.description}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {["Shariah Compliant", "Verified Registrars", "All Pakistan"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 rounded-full border border-brand-primary-hover bg-brand-primary/60 px-3 py-1 text-xs text-brand-ink-on-dark-muted"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-brand-accent-light" />
                    <span>{tag}</span>
                  </span>
                )
              )}
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-brand-accent-light">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-brand-ink-on-dark-muted">
              <li>
                <Link
                  href="/nikah-khwans?service=TRADITIONAL_NIKAH"
                  className="inline-flex items-center gap-2 transition-colors hover:text-brand-accent-light"
                >
                  <span>Traditional Nikah</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/nikah-khwans?service=ONLINE_NIKAH"
                  className="inline-flex items-center gap-2 transition-colors hover:text-brand-accent-light"
                >
                  <span>Online Nikah</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/nikah-khwans?service=COURT_MARRIAGE"
                  className="inline-flex items-center gap-2 transition-colors hover:text-brand-accent-light"
                >
                  <span>Court Marriage</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/#services"
                  className="inline-flex items-center gap-2 transition-colors hover:text-brand-accent-light"
                >
                  <span>Special Packages</span>
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-brand-accent-light">
              Major Cities
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-brand-ink-on-dark-muted">
              {["Lahore", "Karachi", "Islamabad", "Faisalabad"].map((city) => (
                <li key={city}>
                  <Link
                    href={`/nikah-khwans?city=${city}`}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-brand-accent-light"
                  >
                    <MapPin className="h-3.5 w-3.5 text-brand-accent" />
                    <span>{city}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-brand-accent-light">
              Resources &amp; Support
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-brand-ink-on-dark-muted">
              <li>
                <Link
                  href="/nikah-khwans"
                  className="transition-colors hover:text-brand-accent-light"
                >
                  Browse All Nikah Khwans
                </Link>
              </li>
              <li>
                <Link
                  href="/#reviews"
                  className="transition-colors hover:text-brand-accent-light"
                >
                  Couple Reviews
                </Link>
              </li>
              <li>
                <Link
                  href="/#faq"
                  className="transition-colors hover:text-brand-accent-light"
                >
                  Nikah FAQs &amp; Checklist
                </Link>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-brand-accent-light"
                >
                  <Mail className="h-3.5 w-3.5 text-brand-accent-light" />
                  <span>{siteConfig.contactEmail}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-brand-primary-hover pt-6 text-xs text-brand-ink-on-dark-muted sm:flex-row">
          <p>&copy; 2026 {siteConfig.name}. All rights reserved.</p>
          <p className="text-brand-accent-light/90">
            Pakistan&apos;s Premier Nikah Services Platform
          </p>
        </div>
      </div>
    </footer>
  );
}
