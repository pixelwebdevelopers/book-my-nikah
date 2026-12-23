import Link from "next/link";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-brand-accent/30 bg-brand-primary text-brand-ink-on-dark">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:grid-cols-12">
          <div className="col-span-2 sm:col-span-4 lg:col-span-5">
            <Link href="/" aria-label={`${siteConfig.name} home`}>
              <BrandLogo
                variant="full"
                surface="dark"
                size="lg"
                className="h-11 w-auto"
              />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-brand-ink-on-dark-muted">
              Find trusted Nikah Khwans, book online, and make your special day
              hassle-free across Pakistan.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-brand-accent-light">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-brand-ink-on-dark-muted">
              <li>
                <Link
                  href="/nikah-khwans?service=TRADITIONAL_NIKAH"
                  className="transition-colors hover:text-brand-ink-on-dark"
                >
                  Traditional Nikah
                </Link>
              </li>
              <li>
                <Link
                  href="/nikah-khwans?service=ONLINE_NIKAH"
                  className="transition-colors hover:text-brand-ink-on-dark"
                >
                  Online Nikah
                </Link>
              </li>
              <li>
                <Link
                  href="/nikah-khwans?service=COURT_MARRIAGE"
                  className="transition-colors hover:text-brand-ink-on-dark"
                >
                  Court Marriage
                </Link>
              </li>
              <li>
                <Link
                  href="/#services"
                  className="transition-colors hover:text-brand-ink-on-dark"
                >
                  Special Packages
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-brand-accent-light">
              Cities
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-brand-ink-on-dark-muted">
              {["Lahore", "Karachi", "Islamabad", "Faisalabad"].map((city) => (
                <li key={city}>
                  <Link
                    href={`/nikah-khwans?city=${city}`}
                    className="transition-colors hover:text-brand-ink-on-dark"
                  >
                    {city}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-2 lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-brand-accent-light">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-brand-ink-on-dark-muted">
              <li>
                <Link
                  href="/nikah-khwans"
                  className="transition-colors hover:text-brand-ink-on-dark"
                >
                  All Nikah Khwans
                </Link>
              </li>
              <li>
                <Link
                  href="/#reviews"
                  className="transition-colors hover:text-brand-ink-on-dark"
                >
                  Reviews
                </Link>
              </li>
              <li>
                <Link
                  href="/#faq"
                  className="transition-colors hover:text-brand-ink-on-dark"
                >
                  FAQs
                </Link>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="transition-colors hover:text-brand-ink-on-dark"
                >
                  {siteConfig.contactEmail}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-brand-primary-hover pt-6 text-xs text-brand-ink-on-dark-muted sm:flex-row">
          <p>&copy; 2026 {siteConfig.name}. All rights reserved.</p>
          <p>Find &bull; Book &bull; Celebrate</p>
        </div>
      </div>
    </footer>
  );
}
