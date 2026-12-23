import Link from "next/link";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="bg-brand-primary text-brand-ink-on-dark">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" aria-label={`${siteConfig.name} home`}>
              <BrandLogo variant="full" surface="dark" size="md" />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-brand-ink-on-dark-muted">
              {siteConfig.description}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-accent-light">
              Our Services
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-brand-ink-on-dark-muted">
              <li>
                <Link
                  href="/nikah-khwans?service=TRADITIONAL_NIKAH"
                  className="hover:text-brand-ink-on-dark"
                >
                  Traditional Nikah
                </Link>
              </li>
              <li>
                <Link
                  href="/nikah-khwans?service=ONLINE_NIKAH"
                  className="hover:text-brand-ink-on-dark"
                >
                  Online Nikah
                </Link>
              </li>
              <li>
                <Link
                  href="/nikah-khwans?service=COURT_MARRIAGE"
                  className="hover:text-brand-ink-on-dark"
                >
                  Court Marriage
                </Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-brand-ink-on-dark">
                  Special Packages
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-accent-light">
              Major Cities
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-brand-ink-on-dark-muted">
              <li>
                <Link
                  href="/nikah-khwans?city=Lahore"
                  className="hover:text-brand-ink-on-dark"
                >
                  Nikah Khwan in Lahore
                </Link>
              </li>
              <li>
                <Link
                  href="/nikah-khwans?city=Karachi"
                  className="hover:text-brand-ink-on-dark"
                >
                  Nikah Khwan in Karachi
                </Link>
              </li>
              <li>
                <Link
                  href="/nikah-khwans?city=Islamabad"
                  className="hover:text-brand-ink-on-dark"
                >
                  Nikah Khwan in Islamabad
                </Link>
              </li>
              <li>
                <Link
                  href="/nikah-khwans?city=Faisalabad"
                  className="hover:text-brand-ink-on-dark"
                >
                  Nikah Khwan in Faisalabad
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-accent-light">
              Company
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-brand-ink-on-dark-muted">
              <li>
                <Link href="/nikah-khwans" className="hover:text-brand-ink-on-dark">
                  Browse Nikah Khwans
                </Link>
              </li>
              <li>
                <Link href="/#reviews" className="hover:text-brand-ink-on-dark">
                  Couple Reviews
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-brand-ink-on-dark">
                  Nikah FAQs
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-brand-primary-hover pt-6 text-xs text-brand-ink-on-dark-muted sm:flex-row">
          <p>&copy; 2026 {siteConfig.name}. All rights reserved.</p>
          <p>Trusted Nikah Services Across Pakistan</p>
        </div>
      </div>
    </footer>
  );
}
