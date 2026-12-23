import type { Metadata } from "next";
import Link from "next/link";
import { constructMetadata } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  title: "Page Not Found",
  description: "The page you are looking for could not be found.",
  noIndex: true,
});

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-brand-bg px-6 py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-brand-accent-ink">
        404
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-brand-ink sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-base text-brand-ink-secondary">
        Sorry, we could not find the page you are looking for.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center justify-center rounded-full bg-brand-accent px-6 py-3 text-sm font-semibold text-brand-ink-on-dark transition-colors hover:bg-brand-accent-hover"
      >
        Back to Home
      </Link>
    </main>
  );
}
