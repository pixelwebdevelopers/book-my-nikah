import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, FileCheck2 } from "lucide-react";

export interface CityVenueRow {
  venueType: string;
  popularLocations: string;
  authority: string;
}

export interface CityProcessStep {
  step: string;
  title: string;
  detail: string;
}

interface CitySeoDeepDiveProps {
  city: string;
  processTitle: string;
  processSteps: CityProcessStep[];
  venueTitle: string;
  venueRows: CityVenueRow[];
  documentsStandard: string[];
  documentsSpecial: string[];
  nearbyCities: Array<{ name: string; href: string }>;
}

export function CitySeoDeepDive({
  city,
  processTitle,
  processSteps,
  venueTitle,
  venueRows,
  documentsStandard,
  documentsSpecial,
  nearbyCities,
}: CitySeoDeepDiveProps) {
  return (
    <>
      {/* 4-Step City Process */}
      <section className="border-t border-brand-border bg-brand-bg py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
              Step-by-Step in {city}
            </span>
            <h2 className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              {processTitle}
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-brand-border bg-brand-surface p-5 shadow-xs"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-primary text-xs font-bold text-brand-ink-on-dark">
                  {item.step}
                </span>
                <h3 className="mt-4 font-serif text-base font-bold text-brand-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-brand-ink-secondary sm:text-sm">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Venues & Registration Authorities Table */}
      <section className="border-t border-brand-border bg-brand-surface py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
              Venues &amp; Jurisdictions
            </span>
            <h2 className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              {venueTitle}
            </h2>
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-brand-border bg-brand-bg shadow-xs">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead className="bg-brand-surface-warm">
                <tr>
                  <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-brand-ink">
                    Ceremony Setting
                  </th>
                  <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-brand-ink">
                    Popular {city} Locations
                  </th>
                  <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-brand-ink">
                    Registration Authority
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border">
                {venueRows.map((row) => (
                  <tr key={row.venueType}>
                    <td className="px-5 py-4 font-semibold text-brand-primary">
                      {row.venueType}
                    </td>
                    <td className="px-5 py-4 text-brand-ink-secondary">
                      {row.popularLocations}
                    </td>
                    <td className="px-5 py-4 text-brand-ink-secondary">
                      {row.authority}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Documents Checklist + Helpful Legal Guides */}
      <section className="border-t border-brand-border bg-brand-surface-warm py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 sm:p-8">
              <div className="flex items-center gap-2.5">
                <FileCheck2 className="h-5 w-5 text-brand-primary" />
                <h2 className="font-serif text-xl font-bold text-brand-ink">
                  Standard Documents in {city}
                </h2>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-brand-ink-secondary">
                {documentsStandard.map((doc) => (
                  <li key={doc} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 sm:p-8">
              <div className="flex items-center gap-2.5">
                <FileCheck2 className="h-5 w-5 text-brand-accent-ink" />
                <h2 className="font-serif text-xl font-bold text-brand-ink">
                  Special Cases &amp; Overseas Partners
                </h2>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-brand-ink-secondary">
                {documentsSpecial.map((doc) => (
                  <li key={doc} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent-ink" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Essential Guides & Nearby Cities */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 lg:col-span-7">
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-brand-primary" />
                <h3 className="font-serif text-lg font-bold text-brand-ink">
                  Essential Legal Guides for {city} Couples
                </h3>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <Link
                  href="/resources/nikah-nama-columns-13-to-19-guide"
                  className="flex items-center justify-between rounded-xl border border-brand-border bg-brand-bg px-3.5 py-2.5 text-xs font-semibold text-brand-ink hover:border-brand-accent"
                >
                  <span>Nikah Nama Columns 13–19</span>
                  <ArrowRight className="h-3.5 w-3.5 text-brand-primary" />
                </Link>
                <Link
                  href="/resources/nadra-mrc-registration-process"
                  className="flex items-center justify-between rounded-xl border border-brand-border bg-brand-bg px-3.5 py-2.5 text-xs font-semibold text-brand-ink hover:border-brand-accent"
                >
                  <span>NADRA MRC Process</span>
                  <ArrowRight className="h-3.5 w-3.5 text-brand-primary" />
                </Link>
                <Link
                  href="/resources/mofa-attestation-nikah-nama-nadra-mrc"
                  className="flex items-center justify-between rounded-xl border border-brand-border bg-brand-bg px-3.5 py-2.5 text-xs font-semibold text-brand-ink hover:border-brand-accent"
                >
                  <span>MoFA &amp; Embassy Attestation</span>
                  <ArrowRight className="h-3.5 w-3.5 text-brand-primary" />
                </Link>
                <Link
                  href="/resources/verify-nikah-khwan-union-council-license"
                  className="flex items-center justify-between rounded-xl border border-brand-border bg-brand-bg px-3.5 py-2.5 text-xs font-semibold text-brand-ink hover:border-brand-accent"
                >
                  <span>Verify Nikah Khawan License</span>
                  <ArrowRight className="h-3.5 w-3.5 text-brand-primary" />
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 lg:col-span-5">
              <h3 className="font-serif text-lg font-bold text-brand-ink">
                Explore Other Cities
              </h3>
              <p className="mt-1 text-xs text-brand-ink-secondary">
                Compare verified Nikah Khawans and legal registrars across
                Pakistan:
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {nearbyCities.map((c) => (
                  <Link
                    key={c.href}
                    href={c.href}
                    className="inline-flex items-center gap-1 rounded-full border border-brand-border bg-brand-bg px-3.5 py-1.5 text-xs font-semibold text-brand-primary hover:border-brand-accent"
                  >
                    <span>{c.name}</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
