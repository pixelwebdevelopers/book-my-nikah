import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

export interface ServiceCityCardItem {
  city: string;
  href: string;
  image: string;
  imageAlt: string;
  tagline: string;
  areas: string;
  ctaLabel: string;
}

interface ServiceCityCardsProps {
  headingId: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  cities: ServiceCityCardItem[];
}

export function ServiceCityCards({
  headingId,
  eyebrow,
  title,
  subtitle,
  cities,
}: ServiceCityCardsProps) {
  return (
    <section
      aria-labelledby={headingId}
      className="border-t border-brand-border bg-brand-bg py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
            {eyebrow}
          </span>
          <h2
            id={headingId}
            className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl"
          >
            {title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-brand-ink-secondary sm:text-base">
            {subtitle}
          </p>
        </div>

        {/* Mobile Horizontal Snap Slider + Desktop 3-Column Grid */}
        <div className="-mx-4 mt-8 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-6 sm:scroll-px-6 sm:px-6 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
          {cities.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex w-[78vw] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-brand-border bg-brand-surface shadow-xs transition-all hover:-translate-y-0.5 hover:border-brand-accent/70 hover:shadow-md sm:w-[56vw] md:w-auto"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-brand-primary-deep">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 78vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0c261a]/90 via-[#0c261a]/25 to-transparent"
                />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-base font-bold text-brand-ink-on-dark">
                    <MapPin className="h-4 w-4 text-brand-accent-light" />
                    <span>{item.city}</span>
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="font-serif text-lg font-bold text-brand-ink group-hover:text-brand-primary">
                    {item.tagline}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-brand-ink-secondary sm:text-sm">
                    {item.areas}
                  </p>
                </div>

                <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-primary group-hover:text-brand-accent-ink sm:text-sm">
                  <span>{item.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
