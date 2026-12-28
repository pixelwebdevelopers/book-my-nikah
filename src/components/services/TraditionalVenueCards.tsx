import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, FileSignature, Home, Landmark } from "lucide-react";

export const VENUE_IMAGES = {
  mosque: "/images/venues/nikah-mosque.webp",
  "shadi-hall": "/images/venues/nikah-shadi-hall.webp",
  home: "/images/venues/nikah-home.webp",
  "registrar-office": "/images/venues/nikah-registrar-office.webp",
} as const;

export type TraditionalVenueSlug = keyof typeof VENUE_IMAGES;

const VENUE_ITEMS: Array<{
  slug: TraditionalVenueSlug;
  title: string;
  subtitle: string;
  icon: typeof Landmark;
}> = [
  {
    slug: "mosque",
    title: "Nikah in Masjid / Mosque",
    subtitle: "Dignified Sunnah ceremony in local mosques with official Nikah Nama",
    icon: Landmark,
  },
  {
    slug: "shadi-hall",
    title: "Nikah in Shadi Hall / Marquee",
    subtitle: "Punctual Nikah Khwan coordination for Barat, banquet halls & lawns",
    icon: Building2,
  },
  {
    slug: "home",
    title: "Nikah at Home",
    subtitle: "Private family Nikah at your residence, apartment, or bungalow",
    icon: Home,
  },
  {
    slug: "registrar-office",
    title: "Nikah at Registrar Office",
    subtitle: "Fast, same-day Nikah & registration in a licensed registrar chamber",
    icon: FileSignature,
  },
];

interface TraditionalVenueCardsProps {
  city: string;
}

export function TraditionalVenueCards({ city }: TraditionalVenueCardsProps) {
  const citySlug = city.toLowerCase();

  return (
    <section
      aria-labelledby={`venues-${citySlug}-heading`}
      className="border-t border-brand-border bg-brand-surface py-12 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
            Choose Your Ceremony Venue in {city}
          </span>
          <h2
            id={`venues-${citySlug}-heading`}
            className="mt-2 font-serif text-2xl font-bold tracking-tight text-brand-ink sm:text-3xl"
          >
            Nikah Khwan Services by Venue in {city}
          </h2>
          <p className="mt-2 text-sm text-brand-ink-secondary">
            Select where you plan to hold your Nikah in {city} for local rules,
            timings, and registration details.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
          {VENUE_ITEMS.map((venue) => {
            const Icon = venue.icon;
            return (
              <Link
                key={venue.slug}
                href={`/traditional-nikah/${citySlug}/${venue.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-brand-border bg-brand-bg shadow-xs transition-all hover:-translate-y-0.5 hover:border-brand-accent/70 hover:shadow-md"
              >
                <div className="relative h-32 w-full overflow-hidden bg-brand-surface-warm sm:h-40">
                  <Image
                    src={VENUE_IMAGES[venue.slug]}
                    alt={`${venue.title} in ${city}`}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute left-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-xl bg-brand-surface/95 text-brand-primary shadow-xs">
                    <Icon className="h-4 w-4 text-brand-accent-ink" />
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-5">
                  <div>
                    <h3 className="font-serif text-sm font-bold leading-snug text-brand-ink sm:text-base">
                      {venue.title}
                    </h3>
                    <p className="mt-1.5 hidden text-xs leading-relaxed text-brand-ink-secondary sm:block">
                      {venue.subtitle}
                    </p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-primary group-hover:text-brand-accent-ink">
                    <span>View {city} Guide</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
