"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { siteConfig } from "@/config/site";

const SERVICE_LINKS = [
  { label: "Traditional Nikah", href: "/traditional-nikah" },
  { label: "Online Nikah", href: "/online-nikah" },
  { label: "Court Marriage", href: "/court-marriage" },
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
  { label: "All Nikah Khawans", href: "/nikah-khawans" },
  { label: "About Us", href: "/about-us" },
  { label: "Reviews", href: "/reviews" },
  { label: "Resources & Blogs", href: "/resources" },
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
        src="/images/footer-courtyard.webp"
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
              Find trusted Nikah Khawans, book online, and make your special day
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
                    href={`/traditional-nikah/${city.toLowerCase()}`}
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

        {/* Bottom Copyright, Social Profiles & Tagline Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-b border-t border-brand-accent/45 py-4 text-xs text-brand-ink-on-dark-muted sm:flex-row">
          <p>&copy; 2026 {siteConfig.name}. All rights reserved.</p>

          <div className="flex items-center gap-3">
            <a
              href="https://www.crunchbase.com/organization/book-my-nikah"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="BookMyNikah on Crunchbase"
              title="BookMyNikah on Crunchbase"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-brand-accent/40 bg-brand-primary-deep/60 text-brand-ink-on-dark-muted transition-colors hover:border-brand-accent hover:text-brand-accent-light"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M21.6 0H2.4A2.4 2.4 0 0 0 0 2.4v19.2A2.4 2.4 0 0 0 2.4 24h19.2a2.4 2.4 0 0 0 2.4-2.4V2.4A2.4 2.4 0 0 0 21.6 0zM9.84 15.65a3.7 3.7 0 0 1-3.71-3.7 3.7 3.7 0 0 1 3.71-3.7c1.49 0 2.83.88 3.42 2.25h-1.88a1.93 1.93 0 0 0-1.54-.77 2.22 2.22 0 1 0 1.54 3.7h1.88a3.71 3.71 0 0 1-3.42 2.22zm7.2 0a3.69 3.69 0 0 1-2.06-.63v.49H13.3V6.1h1.68v3.78a3.69 3.69 0 0 1 2.06-.63 3.7 3.7 0 1 1 0 7.4zm-.33-5.23a2.22 2.22 0 1 0 2.22 2.22 2.22 2.22 0 0 0-2.22-2.22z" />
              </svg>
            </a>

            <a
              href="https://www.facebook.com/profile.php?id=61577532671532"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="BookMyNikah on Facebook"
              title="BookMyNikah on Facebook"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-brand-accent/40 bg-brand-primary-deep/60 text-brand-ink-on-dark-muted transition-colors hover:border-brand-accent hover:text-brand-accent-light"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M22.675 0h-21.35C.595 0 0 .593 0 1.325v21.351C0 23.406.595 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.406 0 22.675 0z" />
              </svg>
            </a>
          </div>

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
