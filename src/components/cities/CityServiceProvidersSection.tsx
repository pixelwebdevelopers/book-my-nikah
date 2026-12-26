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

  const uniqueProviderIds = new Set([
    ...traditionalProviders.map((p) => p.id),
    ...onlineProviders.map((p) => p.id),
    ...courtProviders.map((p) => p.id),
  ]);
  const hasSinglePageProvider = uniqueProviderIds.size === 1;
  const pillOnTraditional =
    hasSinglePageProvider && traditionalProviders.length === 1;
  const pillOnOnline =
    hasSinglePageProvider && !pillOnTraditional && onlineProviders.length === 1;
  const pillOnCourt =
    hasSinglePageProvider &&
    !pillOnTraditional &&
    !pillOnOnline &&
    courtProviders.length === 1;

  return (
    <div id="providers" className="divide-y divide-brand-border">
      {/* Traditional Nikah in City (Hidden if 0 providers) */}
      {traditionalProviders.length > 0 ? (
        <section
          aria-labelledby={`traditional-${citySlug}-heading`}
          className="py-12 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
                  In-Person Home, Masjid &amp; Marquee
                </span>
                <h2
                  id={`traditional-${citySlug}-heading`}
                  className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl"
                >
                  Traditional Nikah Khwans in {city}
                </h2>
              </div>
              <Link
                href={`/traditional-nikah/${citySlug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary hover:text-brand-accent-ink"
              >
                <span>Full {city} Traditional Nikah Guide</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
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

      {/* Online Nikah in City (Hidden if 0 providers) */}
      {onlineProviders.length > 0 ? (
        <section
          aria-labelledby={`online-${citySlug}-heading`}
          className="bg-brand-surface py-12 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
                  Remote Video &amp; Wakeel Registration
                </span>
                <h2
                  id={`online-${citySlug}-heading`}
                  className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl"
                >
                  Online Nikah Khwans in {city}
                </h2>
              </div>
              <Link
                href="/online-nikah"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary hover:text-brand-accent-ink"
              >
                <span>Complete Online Nikah Guide</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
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

      {/* Court Marriage in City (Hidden if 0 providers) */}
      {courtProviders.length > 0 ? (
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
