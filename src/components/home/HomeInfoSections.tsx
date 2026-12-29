"use client";

import Link from "next/link";
import {
  ArrowRight,
  Award,
  FileCheck2,
  MapPin,
  PhoneCall,
  Scale,
  Search,
  ShieldCheck,
} from "lucide-react";

const HOW_IT_WORKS = [
  {
    step: "01",
    icon: Search,
    title: "Select City & Service",
    description:
      "Choose your city and whether you need a Traditional Nikah, Online Nikah, or Court Marriage.",
  },
  {
    step: "02",
    icon: ShieldCheck,
    title: "Confirm Time & Documents",
    description:
      "Share CNIC details, witness information, and your preferred date and venue for the ceremony.",
  },
  {
    step: "03",
    icon: PhoneCall,
    title: "Ceremony & Nikah Nama",
    description:
      "Our registered Nikah Khawan conducts the ceremony and completes your official Nikah Nama registration.",
  },
];

const COMPLIANCE_PILLARS = [
  {
    icon: FileCheck2,
    title: "Union Council Registered",
    description:
      "Licensed Nikah Registrars authorized to issue official, NADRA-ready Nikah Nama documents.",
  },
  {
    icon: ShieldCheck,
    title: "Official Registration & Records",
    description:
      "Every ceremony is properly recorded with valid Union Council licensing and complete documentation.",
  },
  {
    icon: Scale,
    title: "Shariah & Legal Clarity",
    description:
      "Proper Ijab-o-Qubool, witness verification, and transparent legal guidance for court marriages.",
  },
  {
    icon: Award,
    title: "Experienced Scholars",
    description:
      "Bilingual Nikah Khawans fluent in Urdu, English, Arabic, and regional languages.",
  },
];

const SEO_CITIES = [
  "Lahore",
  "Karachi",
  "Islamabad",
  "Rawalpindi",
  "Faisalabad",
  "Multan",
];

const SEO_AREAS = [
  { label: "DHA Lahore", city: "Lahore" },
  { label: "Gulberg Lahore", city: "Lahore" },
  { label: "Clifton & DHA Karachi", city: "Karachi" },
  { label: "Gulshan-e-Iqbal Karachi", city: "Karachi" },
  { label: "F-7 & F-10 Islamabad", city: "Islamabad" },
  { label: "Bahria Town Rawalpindi", city: "Rawalpindi" },
  { label: "Peoples Colony Faisalabad", city: "Faisalabad" },
  { label: "Model Town Multan", city: "Multan" },
];

export function HomeInfoSections() {
  return (
    <>
      <section
        aria-labelledby="how-it-works-heading"
        className="border-t border-brand-border bg-brand-surface py-14 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="flex items-center justify-center gap-4">
              <span className="h-px w-12 bg-brand-border-strong" />
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
                Simple Process
              </span>
              <span className="h-px w-12 bg-brand-border-strong" />
            </div>
            <h2
              id="how-it-works-heading"
              className="mt-2 font-serif text-3xl font-bold tracking-tight text-brand-ink sm:text-4xl"
            >
              How Book My Nikah Works
            </h2>
            <p className="mt-2.5 text-sm text-brand-ink-secondary sm:text-base">
              Book your Nikah Khawan in three simple steps
            </p>
          </div>

          <div className="relative mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {HOW_IT_WORKS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.step}
                  className="relative flex flex-col rounded-2xl border border-brand-border bg-brand-bg p-6 shadow-xs transition-all hover:border-brand-accent/60 hover:shadow-md sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-primary text-brand-accent-light">
                      <Icon size={20} className="h-5 w-5" />
                    </div>
                    <span className="font-serif text-2xl font-bold tabular-nums text-brand-border-strong">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif text-lg font-bold text-brand-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-ink-secondary">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Verified Nikah Khawans (E-E-A-T & Legal Compliance) */}
      <section
        aria-labelledby="compliance-heading"
        className="border-t border-brand-border bg-brand-surface-warm py-14 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2
              id="compliance-heading"
              className="font-serif text-3xl font-bold tracking-tight text-brand-ink sm:text-4xl"
            >
              Registered Nikah Khawans &amp; Legal Nikah Nama Registration
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-brand-ink-secondary sm:text-base">
              Our registered registrars handle Union Council licensing, proper
              documentation, and Shariah compliance across Traditional, Online,
              and Court Marriage ceremonies.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {COMPLIANCE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.title}
                  className="flex flex-col rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-accent-soft text-brand-accent-ink">
                    <Icon size={20} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-bold text-brand-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-ink-secondary">
                    {pillar.description}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-9 text-center">
            <Link
              href="/nikah-khawans"
              className="inline-flex items-center gap-2 rounded-full bg-brand-primary px-7 py-3 text-sm font-semibold text-brand-ink-on-dark shadow-sm transition-colors hover:bg-brand-primary-hover"
            >
              <span>Book a Nikah Khawan</span>
              <ArrowRight size={16} className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Cities & Areas Covered (SEO Internal Link Directory) */}
      <section
        aria-labelledby="coverage-heading"
        className="border-t border-brand-border bg-brand-bg py-14 lg:py-18"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="coverage-heading"
                className="font-serif text-3xl font-bold tracking-tight text-brand-ink sm:text-4xl"
              >
                Nikah Khawans Across Pakistan
              </h2>
              <p className="mt-1.5 text-sm text-brand-ink-secondary sm:text-base">
                Book registered Nikah Khawan services by city and neighborhood
              </p>
            </div>
            <Link
              href="/nikah-khawans"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-accent-ink hover:text-brand-primary"
            >
              <span>View All Nikah Khawans</span>
              <ArrowRight size={16} className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
            {SEO_CITIES.map((city) => (
              <Link
                key={city}
                href={`/nikah-khawans?city=${encodeURIComponent(city)}`}
                className="group flex items-center justify-between rounded-xl border border-brand-border bg-brand-surface px-4 py-3.5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-brand-accent hover:shadow-sm"
              >
                <div className="flex items-center gap-2.5">
                  <MapPin
                    size={16}
                    className="h-4 w-4 shrink-0 text-brand-accent"
                  />
                  <span className="text-sm font-semibold text-brand-ink">
                    {city}
                  </span>
                </div>
                <ArrowRight
                  size={14}
                  className="h-3.5 w-3.5 shrink-0 text-brand-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:text-brand-primary"
                />
              </Link>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-brand-border bg-brand-surface p-5 sm:p-6">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-brand-accent-ink">
              Popular Neighborhoods &amp; Sectors
            </h3>
            <div className="mt-3.5 flex flex-wrap gap-2.5">
              {SEO_AREAS.map((area) => (
                <Link
                  key={area.label}
                  href={`/nikah-khawans?city=${encodeURIComponent(area.city)}`}
                  className="rounded-full border border-brand-border bg-brand-bg px-4 py-1.5 text-xs font-medium text-brand-ink-secondary transition-colors hover:border-brand-accent hover:bg-brand-accent-soft hover:text-brand-ink"
                >
                  {area.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
