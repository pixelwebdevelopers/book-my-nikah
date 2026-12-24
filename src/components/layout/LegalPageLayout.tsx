import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

interface LegalPageLayoutProps {
  title: string;
  lastUpdated: string;
  children: React.ReactNode;
}

export function LegalPageLayout({
  title,
  lastUpdated,
  children,
}: LegalPageLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-brand-bg text-brand-ink">
      <SiteHeader />

      <main className="flex-1 py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-accent-ink hover:text-brand-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </Link>

          <article className="mt-5 rounded-3xl border border-brand-border bg-brand-surface p-6 shadow-xs sm:p-10">
            <header className="border-b border-brand-border pb-6">
              <h1 className="font-serif text-3xl font-bold tracking-tight text-brand-ink sm:text-4xl">
                {title}
              </h1>
              <p className="mt-2 text-xs font-medium text-brand-ink-muted">
                Last updated: {lastUpdated}
              </p>
            </header>

            <div className="mt-7 space-y-6 text-sm leading-relaxed text-brand-ink-secondary sm:text-base [&_h2]:mt-8 [&_h2]:font-serif [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-brand-ink [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
              {children}
            </div>
          </article>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
