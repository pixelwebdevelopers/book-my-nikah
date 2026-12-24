import Link from "next/link";
import { ArrowRight, Building2, Scale, Video } from "lucide-react";

const COMPARISON_ROWS = [
  {
    label: "Setting",
    traditional: "Home, Masjid, or Shadi Hall",
    online: "Google Meet, Zoom, or Video Call",
    court: "Registrar Office or Chambers",
  },
  {
    label: "Presence",
    traditional: "Both partners in person",
    online: "Remote via video + local Wakeel",
    court: "Both partners in person",
  },
  {
    label: "Witnesses",
    traditional: "2 adult witnesses at venue",
    online: "2 witnesses with Nikah Khwan",
    court: "2 witnesses with original CNICs",
  },
  {
    label: "Registration",
    traditional: "Union Council Nikah Nama",
    online: "Union Council + NADRA MRC",
    court: "Same-day legal registration",
  },
  {
    label: "Best For",
    traditional: "Family & traditional weddings",
    online: "Overseas & distant couples",
    court: "Fast, private legal marriage",
  },
];

const MOBILE_CARDS = [
  {
    title: "Traditional Nikah",
    tag: "In-Person",
    icon: Building2,
    href: "/nikah-khwans?service=TRADITIONAL_NIKAH",
    cta: "Find Traditional Nikah Khwans",
    keyName: "traditional" as const,
  },
  {
    title: "Online Nikah",
    tag: "Remote Video",
    icon: Video,
    href: "/nikah-khwans?service=ONLINE_NIKAH",
    cta: "Find Online Nikah Khwans",
    keyName: "online" as const,
  },
  {
    title: "Court Marriage",
    tag: "Civil & Legal",
    icon: Scale,
    href: "/nikah-khwans?service=COURT_MARRIAGE",
    cta: "Find Court Marriage Experts",
    keyName: "court" as const,
  },
];

export function ServiceComparisonSection() {
  return (
    <section
      id="compare-services"
      aria-labelledby="compare-heading"
      className="border-t border-brand-border bg-brand-surface py-14 lg:py-18"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-brand-border-strong" />
            <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
              Compare Options
            </span>
            <span className="h-px w-12 bg-brand-border-strong" />
          </div>
          <h2
            id="compare-heading"
            className="mt-2 font-serif text-3xl font-bold tracking-tight text-brand-ink sm:text-4xl"
          >
            Traditional vs. Online vs. Court Marriage
          </h2>
          <p className="mt-2.5 text-sm text-brand-ink-secondary sm:text-base">
            Quickly compare how each Nikah service works in Pakistan before
            booking.
          </p>
        </div>

        {/* Desktop & Laptop Comparison Table */}
        <div className="mt-10 hidden overflow-hidden rounded-3xl border border-brand-border bg-brand-bg shadow-xs md:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-brand-border bg-brand-primary text-brand-ink-on-dark">
                <th className="w-1/5 px-6 py-5 text-xs font-semibold uppercase tracking-wider text-brand-accent-light">
                  Comparison
                </th>
                <th className="w-[26.6%] px-6 py-5">
                  <div className="flex items-center gap-2.5">
                    <Building2 className="h-4 w-4 text-brand-accent-light" />
                    <span className="font-serif text-base font-bold">
                      Traditional Nikah
                    </span>
                  </div>
                </th>
                <th className="w-[26.6%] px-6 py-5">
                  <div className="flex items-center gap-2.5">
                    <Video className="h-4 w-4 text-brand-accent-light" />
                    <span className="font-serif text-base font-bold">
                      Online Nikah
                    </span>
                  </div>
                </th>
                <th className="w-[26.6%] px-6 py-5">
                  <div className="flex items-center gap-2.5">
                    <Scale className="h-4 w-4 text-brand-accent-light" />
                    <span className="font-serif text-base font-bold">
                      Court Marriage
                    </span>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border bg-brand-surface text-sm">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.label} className="hover:bg-brand-surface-subtle">
                  <th
                    scope="row"
                    className="px-6 py-4 font-semibold text-brand-ink"
                  >
                    {row.label}
                  </th>
                  <td className="px-6 py-4 text-brand-ink-secondary">
                    {row.traditional}
                  </td>
                  <td className="px-6 py-4 text-brand-ink-secondary">
                    {row.online}
                  </td>
                  <td className="px-6 py-4 text-brand-ink-secondary">
                    {row.court}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t border-brand-border bg-brand-bg text-xs font-semibold">
                <td className="px-6 py-4 text-brand-ink-muted">Explore</td>
                <td className="px-6 py-4">
                  <Link
                    href="/nikah-khwans?service=TRADITIONAL_NIKAH"
                    className="inline-flex items-center gap-1 text-brand-accent-ink hover:text-brand-primary"
                  >
                    <span>Browse Traditional</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </td>
                <td className="px-6 py-4">
                  <Link
                    href="/nikah-khwans?service=ONLINE_NIKAH"
                    className="inline-flex items-center gap-1 text-brand-accent-ink hover:text-brand-primary"
                  >
                    <span>Browse Online</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </td>
                <td className="px-6 py-4">
                  <Link
                    href="/nikah-khwans?service=COURT_MARRIAGE"
                    className="inline-flex items-center gap-1 text-brand-accent-ink hover:text-brand-primary"
                  >
                    <span>Browse Court Marriage</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Mobile Stacked Cards (No Horizontal Scroll) */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:hidden">
          {MOBILE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.title}
                className="overflow-hidden rounded-2xl border border-brand-border bg-brand-bg shadow-xs"
              >
                <div className="flex items-center justify-between bg-brand-primary px-4 py-3.5 text-brand-ink-on-dark">
                  <div className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 text-brand-accent-light" />
                    <h3 className="font-serif text-base font-bold">
                      {card.title}
                    </h3>
                  </div>
                  <span className="rounded-full bg-brand-primary-hover px-2.5 py-0.5 text-[11px] font-medium text-brand-accent-light">
                    {card.tag}
                  </span>
                </div>

                <dl className="divide-y divide-brand-border bg-brand-surface px-4 text-xs">
                  {COMPARISON_ROWS.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-baseline justify-between gap-4 py-2.5"
                    >
                      <dt className="shrink-0 font-semibold text-brand-ink">
                        {row.label}
                      </dt>
                      <dd className="text-right text-brand-ink-secondary">
                        {row[card.keyName]}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="border-t border-brand-border bg-brand-bg px-4 py-3">
                  <Link
                    href={card.href}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-accent-ink hover:text-brand-primary"
                  >
                    <span>{card.cta}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
