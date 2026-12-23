import type { Metadata } from "next";
import Link from "next/link";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { siteConfig } from "@/config/site";
import { constructMetadata } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <header className="border-b border-brand-border bg-brand-bg">
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5"
        >
          <Link href="/" aria-label={`${siteConfig.name} home`}>
            <BrandLogo variant="full" surface="light" size="md" />
          </Link>
        </nav>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 py-20">
        <section aria-labelledby="hero-heading" className="max-w-2xl">
          <span className="inline-flex rounded-full bg-brand-accent px-3.5 py-1 text-xs font-semibold text-brand-ink-on-dark">
            Pakistan&apos;s Premier Nikah Services Platform
          </span>
          <h1
            id="hero-heading"
            className="mt-4 text-4xl font-bold tracking-tight text-brand-ink sm:text-5xl"
          >
            {siteConfig.name}
          </h1>
          <p className="mt-6 text-lg leading-8 text-brand-ink-secondary">
            {siteConfig.description}
          </p>
        </section>
      </main>

      <footer className="border-t border-brand-border bg-brand-surface-warm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 text-sm text-brand-ink-secondary">
          <p>&copy; 2026 {siteConfig.name}. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
