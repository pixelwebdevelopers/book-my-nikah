import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { constructMetadata } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <header className="border-b border-zinc-200 dark:border-zinc-800">
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4"
        >
          <span className="text-lg font-semibold tracking-tight">
            {siteConfig.name}
          </span>
        </nav>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 py-20">
        <section aria-labelledby="hero-heading" className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            Islamic Marriage &amp; Nikah Services
          </p>
          <h1
            id="hero-heading"
            className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl"
          >
            {siteConfig.name}
          </h1>
          <p className="mt-6 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            {siteConfig.description}
          </p>
        </section>
      </main>

      <footer className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 text-sm text-zinc-500 dark:text-zinc-400">
          <p>&copy; 2026 {siteConfig.name}. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
