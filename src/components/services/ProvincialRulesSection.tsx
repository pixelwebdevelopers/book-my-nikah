import { CheckCircle2, Scale } from "lucide-react";

const PROVINCIAL_RULES = [
  {
    region: "Islamabad (ICT)",
    statute: "Muslim Family Laws Ordinance (MFLO) 1961",
    points: [
      "Minimum age: 18+ with valid original CNIC, NICOP, or passport for smooth registration.",
      "Registered with Islamabad Capital Territory (ICT) Union Councils / CDA sector offices.",
      "Eligible for computerized NADRA MRC and Ministry of Foreign Affairs (MoFA) attestation.",
    ],
  },
  {
    region: "Punjab (Lahore, Rawalpindi, Faisalabad, Multan)",
    statute: "MFLO 1961 & Punjab Marriage Restraint (Amendment) Act 2015",
    points: [
      "All 25 columns of the Punjab Nikah Nama must be filled accurately (especially Columns 13–19 on Haq Mehr & delegated rights).",
      "Registered via local Municipal Corporation Union Councils (MCL, MCR, MCF, MCM) or Cantonment Boards (LCB, RCB, CCB, MCB).",
      "18+ original CNICs of couple and two adult Muslim witnesses recommended for instant verification.",
    ],
  },
  {
    region: "Sindh (Karachi)",
    statute: "MFLO 1961 & Sindh Child Marriage Restraint Act 2013",
    points: [
      "Strictly 18+ minimum age for both bride and groom under Sindh provincial law.",
      "Registered with Karachi Town Municipal Corporations (TMCs) or Clifton Cantonment Board (CBC).",
      "Mandatory verification of two adult Muslim witnesses and official Nikah register entry for NADRA MRC.",
    ],
  },
];

export function ProvincialRulesSection() {
  return (
    <section
      aria-labelledby="provincial-rules-heading"
      className="border-t border-brand-border bg-brand-surface-warm py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
            Legal &amp; Provincial Compliance
          </span>
          <h2
            id="provincial-rules-heading"
            className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl"
          >
            Marriage Rules &amp; Regulations Across Pakistan
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-brand-ink-secondary sm:text-base">
            While Islamic Nikah principles are uniform, marriage registration
            and age statutes vary by province. Here is how legal compliance works
            in Islamabad, Punjab, and Sindh.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {PROVINCIAL_RULES.map((item) => (
            <article
              key={item.region}
              className="flex flex-col rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs"
            >
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-accent-soft text-brand-accent-ink">
                  <Scale className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-brand-ink">
                    {item.region}
                  </h3>
                  <p className="text-xs font-medium text-brand-accent-ink">
                    {item.statute}
                  </p>
                </div>
              </div>

              <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-brand-ink-secondary">
                {item.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
