import { Suspense } from "react";
import { getProvidersByService } from "@/lib/services-data";
import { ServiceProvidersList } from "@/components/services/ServiceProvidersList";

async function OnlineProvidersInner() {
  const providers = await getProvidersByService("ONLINE_NIKAH");
  return (
    <ServiceProvidersList
      providers={providers}
      serviceType="ONLINE_NIKAH"
      hideCityFilter
      locationOverride="Online"
    />
  );
}

interface OnlineNikahProvidersSectionProps {
  title?: string;
  description?: string;
}

export function OnlineNikahProvidersSection({
  title = "Online Nikah Khawans in Pakistan",
  description = "Book our registered Online Nikah Khawan for your live video ceremony and official Union Council registration.",
}: OnlineNikahProvidersSectionProps) {
  return (
    <section
      id="online-registrars"
      className="border-t border-brand-border bg-brand-bg py-14 lg:py-18"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <h2 className="font-serif text-2xl font-bold tracking-tight text-brand-ink sm:text-3xl">
            {title}
          </h2>
          <p className="mt-2 text-sm text-brand-ink-secondary">{description}</p>
        </div>

        <Suspense
          fallback={
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-72 animate-pulse rounded-2xl border border-brand-border bg-brand-surface"
                />
              ))}
            </div>
          }
        >
          <OnlineProvidersInner />
        </Suspense>
      </div>
    </section>
  );
}
