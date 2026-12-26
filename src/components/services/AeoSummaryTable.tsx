import { Scale } from "lucide-react";

export interface AeoSummaryRow {
  label: string;
  value: string;
}

interface AeoSummaryTableProps {
  headingId: string;
  eyebrow: string;
  title: string;
  directAnswer: string;
  rows: AeoSummaryRow[];
  regulationNote?: {
    title: string;
    lawName: string;
    details: string[];
  };
}

export function AeoSummaryTable({
  headingId,
  eyebrow,
  title,
  directAnswer,
  rows,
  regulationNote,
}: AeoSummaryTableProps) {
  return (
    <section
      aria-labelledby={headingId}
      className="border-b border-brand-border bg-brand-surface py-12 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Direct Answer + Table */}
          <div className={regulationNote ? "lg:col-span-7" : "lg:col-span-12"}>
            <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
              {eyebrow}
            </span>
            <h2
              id={headingId}
              className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl"
            >
              {title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-brand-ink-secondary sm:text-base">
              {directAnswer}
            </p>

            <div className="mt-6 overflow-hidden rounded-2xl border border-brand-border bg-brand-bg shadow-xs">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="bg-brand-surface-warm">
                  <tr>
                    <th
                      scope="col"
                      className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-brand-ink sm:px-5"
                    >
                      Requirement / Detail
                    </th>
                    <th
                      scope="col"
                      className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-brand-ink sm:px-5"
                    >
                      Standard &amp; Compliance
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {rows.map((row) => (
                    <tr key={row.label}>
                      <th
                        scope="row"
                        className="w-2/5 px-4 py-3 font-semibold text-brand-ink sm:px-5"
                      >
                        {row.label}
                      </th>
                      <td className="px-4 py-3 text-brand-ink-secondary sm:px-5">
                        {row.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Provincial Legal Rule Callout */}
          {regulationNote ? (
            <aside className="rounded-2xl border border-brand-border bg-brand-surface-warm p-6 sm:p-7 lg:col-span-5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-primary text-brand-ink-on-dark">
                  <Scale className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-accent-ink">
                    {regulationNote.lawName}
                  </p>
                  <h3 className="font-serif text-lg font-bold text-brand-ink">
                    {regulationNote.title}
                  </h3>
                </div>
              </div>

              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-brand-ink-secondary">
                {regulationNote.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-accent-ink"
                    />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </aside>
          ) : null}
        </div>
      </div>
    </section>
  );
}
