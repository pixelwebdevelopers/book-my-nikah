import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { siteConfig } from "@/config/site";

const SERVICE_LINKS = [
  { label: "Traditional Nikah", href: "/nikah-khwans?service=TRADITIONAL_NIKAH" },
  { label: "Online Nikah", href: "/nikah-khwans?service=ONLINE_NIKAH" },
  { label: "Court Marriage", href: "/nikah-khwans?service=COURT_MARRIAGE" },
  { label: "Special Packages", href: "/#services" },
];

const CITY_LINKS = [
  "Lahore",
  "Karachi",
  "Islamabad",
  "Rawalpindi",
  "Faisalabad",
  "Multan",
];

const COMPANY_LINKS = [
  { label: "All Nikah Khwans", href: "/nikah-khwans" },
  { label: "Reviews", href: "/#reviews" },
  { label: "FAQs", href: "/#faq" },
  { label: "Contact Support", href: "/contact-support" },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Disclaimer", href: "/disclaimer" },
  { label: "Cookie Policy", href: "/cookie-policy" },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-brand-primary-deep text-brand-ink-on-dark">
      {/* Custom Background Image */}
      <Image
        src="/images/footer-courtyard.jpg"
        alt=""
        fill
        unoptimized
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Rich Dark Emerald Gradient for Crisp Text Readability Across Desktop, Laptop & Mobile */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(8,26,18,0.97) 0%, rgba(10,32,22,0.93) 55%, rgba(12,38,26,0.86) 100%)",
        }}
      />

      {/* Subtle Top Gold Border */}
      <div
        aria-hidden="true"
        className="relative z-10 h-px w-full bg-gradient-to-r from-transparent via-brand-accent to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-8 pt-12 sm:px-6 lg:px-8 lg:pt-14">
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 lg:grid-cols-12 lg:gap-6">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-4">
            <Link href="/" aria-label={`${siteConfig.name} home`}>
              <BrandLogo
                variant="full"
                surface="dark"
                size="lg"
                className="h-12 w-auto"
              />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-brand-ink-on-dark-muted">
              Find trusted Nikah Khwans, book online, and make your special day
              hassle-free across Pakistan.
            </p>
          </div>

          {/* Services Column */}
          <div className="col-span-1 lg:col-span-2 lg:border-l lg:border-brand-accent/40 lg:pl-6">
            <h3 className="font-serif text-sm font-bold uppercase tracking-wider text-brand-accent-light">
              Services
            </h3>
            <span
              aria-hidden="true"
              className="mt-1.5 block h-px w-9 bg-brand-accent"
            />
            <ul className="mt-4 space-y-2.5 text-sm text-brand-ink-on-dark-muted">
              {SERVICE_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 transition-colors hover:text-brand-ink-on-dark"
                  >
                    <ChevronRight className="h-3.5 w-3.5 shrink-0 text-brand-accent transition-transform group-hover:translate-x-0.5" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Cities Column */}
          <div className="col-span-1 lg:col-span-2 lg:border-l lg:border-brand-accent/40 lg:pl-6">
            <h3 className="font-serif text-sm font-bold uppercase tracking-wider text-brand-accent-light">
              Cities
            </h3>
            <span
              aria-hidden="true"
              className="mt-1.5 block h-px w-9 bg-brand-accent"
            />
            <ul className="mt-4 space-y-2.5 text-sm text-brand-ink-on-dark-muted">
              {CITY_LINKS.map((city) => (
                <li key={city}>
                  <Link
                    href={`/nikah-khwans?city=${city}`}
                    className="group inline-flex items-center gap-1.5 transition-colors hover:text-brand-ink-on-dark"
                  >
                    <ChevronRight className="h-3.5 w-3.5 shrink-0 text-brand-accent transition-transform group-hover:translate-x-0.5" />
                    <span>{city}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div className="col-span-1 lg:col-span-2 lg:border-l lg:border-brand-accent/40 lg:pl-6">
            <h3 className="font-serif text-sm font-bold uppercase tracking-wider text-brand-accent-light">
              Company
            </h3>
            <span
              aria-hidden="true"
              className="mt-1.5 block h-px w-9 bg-brand-accent"
            />
            <ul className="mt-4 space-y-2.5 text-sm text-brand-ink-on-dark-muted">
              {COMPANY_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 transition-colors hover:text-brand-ink-on-dark"
                  >
                    <ChevronRight className="h-3.5 w-3.5 shrink-0 text-brand-accent transition-transform group-hover:translate-x-0.5" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="group inline-flex items-center gap-1.5 break-all transition-colors hover:text-brand-ink-on-dark"
                >
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-brand-accent transition-transform group-hover:translate-x-0.5" />
                  <span>{siteConfig.contactEmail}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Legal Column */}
          <div className="col-span-1 lg:col-span-2 lg:border-l lg:border-brand-accent/40 lg:pl-6">
            <h3 className="font-serif text-sm font-bold uppercase tracking-wider text-brand-accent-light">
              Legal
            </h3>
            <span
              aria-hidden="true"
              className="mt-1.5 block h-px w-9 bg-brand-accent"
            />
            <ul className="mt-4 space-y-2.5 text-sm text-brand-ink-on-dark-muted">
              {LEGAL_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 transition-colors hover:text-brand-ink-on-dark"
                  >
                    <ChevronRight className="h-3.5 w-3.5 shrink-0 text-brand-accent transition-transform group-hover:translate-x-0.5" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Tagline Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-b border-t border-brand-accent/45 py-4 text-xs text-brand-ink-on-dark-muted sm:flex-row">
          <p>&copy; 2026 {siteConfig.name}. All rights reserved.</p>
          <p className="flex items-center gap-2.5 tracking-wide">
            <span className="text-brand-accent">|</span>
            <span>Find</span>
            <span className="text-brand-accent">|</span>
            <span>Book</span>
            <span className="text-brand-accent">|</span>
            <span>Celebrate</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
