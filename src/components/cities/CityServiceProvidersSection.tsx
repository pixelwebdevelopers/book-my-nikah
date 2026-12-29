import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getProvidersByService } from "@/lib/services-data";
import { ServiceProvidersList } from "@/components/services/ServiceProvidersList";

interface CityServiceProvidersSectionProps {
  city: string;
}

export async function CityServiceProvidersSection({
  city,
}: CityServiceProvidersSectionProps) {
  const citySlug = city.toLowerCase();

  const [traditionalProviders, onlineProviders, courtProviders] =
    await Promise.all([
      getProvidersByService("TRADITIONAL_NIKAH", city),
      getProvidersByService("ONLINE_NIKAH", city),
      getProvidersByService("COURT_MARRIAGE", city),
    ]);

  if (
    traditionalProviders.length === 0 &&
    onlineProviders.length === 0 &&
    courtProviders.length === 0
  ) {
    return null;
  }

  const combineTraditionalAndOnline =
    traditionalProviders.length === 1 &&
    onlineProviders.length === 1 &&
    traditionalProviders[0].id === onlineProviders[0].id;

  const combineTraditionalAndCourt =
    traditionalProviders.length === 1 &&
    courtProviders.length === 1 &&
    traditionalProviders[0].id === courtProviders[0].id;

  const combineOnlineAndCourt =
    !combineTraditionalAndOnline &&
    !combineTraditionalAndCourt &&
    onlineProviders.length === 1 &&
    courtProviders.length === 1 &&
    onlineProviders[0].id === courtProviders[0].id;

  const uniqueProviderIds = new Set([
    ...traditionalProviders.map((p) => p.id),
    ...onlineProviders.map((p) => p.id),
    ...courtProviders.map((p) => p.id),
  ]);
  const hasSinglePageProvider = uniqueProviderIds.size === 1;
  const pillOnTraditional =
    hasSinglePageProvider && traditionalProviders.length === 1;
  const pillOnOnline =
    hasSinglePageProvider &&
    !combineTraditionalAndOnline &&
    !pillOnTraditional &&
    onlineProviders.length === 1;
  const pillOnCourt =
    hasSinglePageProvider &&
    !combineTraditionalAndCourt &&
    !combineOnlineAndCourt &&
    !pillOnTraditional &&
    !pillOnOnline &&
    courtProviders.length === 1;

  const traditionalEyebrow =
    combineTraditionalAndOnline && combineTraditionalAndCourt
      ? "In-Person, Remote Video & Legal Chambers"
      : combineTraditionalAndOnline
        ? "In-Person Home, Masjid, Marquee & Remote Video"
        : combineTraditionalAndCourt
          ? "In-Person Home, Masjid, Marquee & Legal Chambers"
          : "In-Person Home, Masjid & Marquee";

  const traditionalHeading =
    combineTraditionalAndOnline && combineTraditionalAndCourt
      ? `Traditional, Online & Court Marriage Nikah Khwan in ${city}`
      : combineTraditionalAndOnline
        ? `Traditional & Online Nikah Khwan in ${city}`
        : combineTraditionalAndCourt
          ? `Traditional Nikah & Court Marriage Registrar in ${city}`
          : `Traditional Nikah Khwans in ${city}`;

  return (
    <div id="providers" className="divide-y divide-brand-border">
      {/* Traditional (or combined) Nikah in City (Hidden if 0 providers) */}
      {traditionalProviders.length > 0 ? (
        <section
          aria-labelledby={`traditional-${citySlug}-heading`}
          className="py-12 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
                  {traditionalEyebrow}
                </span>
                <h2
                  id={`traditional-${citySlug}-heading`}
                  className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl"
                >
                  {traditionalHeading}
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href={`/traditional-nikah/${citySlug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary hover:text-brand-accent-ink"
                >
                  <span>Full {city} Traditional Nikah Guide</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                {combineTraditionalAndOnline ? (
                  <Link
                    href="/online-nikah"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary hover:text-brand-accent-ink"
                  >
                    <span>Online Nikah Guide</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                ) : null}
                {combineTraditionalAndCourt ? (
                  <Link
                    href={`/court-marriage/${citySlug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary hover:text-brand-accent-ink"
                  >
                    <span>{city} Court Marriage Guide</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                ) : null}
              </div>
            </div>

            <div className="mt-8">
              <ServiceProvidersList
                providers={traditionalProviders}
                serviceType="TRADITIONAL_NIKAH"
                initialCity={city}
                hideCityFilter
                enableFloatingPill={pillOnTraditional}
              />
            </div>
          </div>
        </section>
      ) : null}

      {/* Online Nikah in City (Hidden if 0 providers or combined with Traditional above) */}
      {!combineTraditionalAndOnline && onlineProviders.length > 0 ? (
        <section
          aria-labelledby={`online-${citySlug}-heading`}
          className="bg-brand-surface py-12 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
                  {combineOnlineAndCourt
                    ? "Remote Video & Same-Day Legal Chambers"
                    : "Remote Video & Wakeel Registration"}
                </span>
                <h2
                  id={`online-${citySlug}-heading`}
                  className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl"
                >
                  {combineOnlineAndCourt
                    ? `Online Nikah & Court Marriage Registrar in ${city}`
                    : `Online Nikah Khwans in ${city}`}
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/online-nikah"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary hover:text-brand-accent-ink"
                >
                  <span>Complete Online Nikah Guide</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                {combineOnlineAndCourt ? (
                  <Link
                    href={`/court-marriage/${citySlug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary hover:text-brand-accent-ink"
                  >
                    <span>{city} Court Marriage Guide</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                ) : null}
              </div>
            </div>

            <div className="mt-8">
              <ServiceProvidersList
                providers={onlineProviders}
                serviceType="ONLINE_NIKAH"
                initialCity={city}
                hideCityFilter
                enableFloatingPill={pillOnOnline}
              />
            </div>
          </div>
        </section>
      ) : null}

      {/* Court Marriage in City (Hidden if 0 providers or combined above) */}
      {!combineTraditionalAndCourt &&
      !combineOnlineAndCourt &&
      courtProviders.length > 0 ? (
        <section
          aria-labelledby={`court-${citySlug}-heading`}
          className="py-12 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
                  Same-Day Legal Chambers
                </span>
                <h2
                  id={`court-${citySlug}-heading`}
                  className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl"
                >
                  Court Marriage Registrars in {city}
                </h2>
              </div>
              <Link
                href={`/court-marriage/${citySlug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary hover:text-brand-accent-ink"
              >
                <span>Full {city} Court Marriage Guide</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8">
              <ServiceProvidersList
                providers={courtProviders}
                serviceType="COURT_MARRIAGE"
                initialCity={city}
                hideCityFilter
                enableFloatingPill={pillOnCourt}
              />
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
