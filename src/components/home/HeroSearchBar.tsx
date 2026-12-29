"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, ChevronDown, MapPin, Search, Users } from "lucide-react";
import { SERVICE_TYPE_META, type ServiceTypeKey } from "@/lib/nikah-khwan";
import { fetchDetectedCity } from "@/lib/geo-city";

interface HeroSearchBarProps {
  cities: string[];
}

export function HeroSearchBar({ cities }: HeroSearchBarProps) {
  const router = useRouter();
  const containerRef = useRef<HTMLFormElement>(null);

  const [city, setCity] = useState("");
  const [service, setService] = useState<ServiceTypeKey | "">("");
  const [openMenu, setOpenMenu] = useState<"city" | "service" | null>(null);

  useEffect(() => {
    let active = true;
    fetchDetectedCity().then((detected) => {
      if (active && detected) {
        setCity((prev) => prev || detected);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpenMenu(null);
      }
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") setOpenMenu(null);
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    setOpenMenu(null);
    const citySlug = city.trim().toLowerCase();

    if (service === "ONLINE_NIKAH") {
      router.push("/online-nikah");
      return;
    }

    if (service === "TRADITIONAL_NIKAH") {
      router.push(citySlug ? `/traditional-nikah/${citySlug}` : "/traditional-nikah");
      return;
    }

    if (service === "COURT_MARRIAGE") {
      router.push(citySlug ? `/court-marriage/${citySlug}` : "/court-marriage");
      return;
    }

    const params = new URLSearchParams();
    if (city) params.set("city", city);
    const qs = params.toString();
    router.push(qs ? `/nikah-khawans?${qs}` : "/nikah-khawans");
  }

  const serviceKeys = Object.keys(SERVICE_TYPE_META) as ServiceTypeKey[];

  return (
    <form
      ref={containerRef}
      onSubmit={handleSearch}
      role="search"
      aria-label="Find a Nikah Khawan"
      {...({
        toolname: "search_nikah_khwans",
        tooldescription:
          "Find verified Nikah Khawans and marriage registrars in Pakistan by city and service.",
      } as Record<string, string>)}
      className="relative z-40 mx-auto mt-7 flex w-full max-w-lg flex-col gap-1.5 rounded-2xl border border-brand-border bg-brand-surface p-1.5 shadow-xl sm:w-fit sm:max-w-none sm:flex-row sm:items-center sm:rounded-full md:mx-0"
    >
      {/* Select City Custom Dropdown */}
      <div className="relative sm:w-44">
        <button
          type="button"
          onClick={() =>
            setOpenMenu((prev) => (prev === "city" ? null : "city"))
          }
          aria-haspopup="listbox"
          aria-expanded={openMenu === "city"}
          className="flex w-full items-center justify-between gap-2 rounded-xl border-b border-brand-border px-3 py-2.5 text-left text-sm font-medium text-brand-ink transition-colors hover:bg-brand-surface-subtle sm:rounded-l-full sm:rounded-r-none sm:border-b-0 sm:border-r sm:py-2"
        >
          <span className="flex min-w-0 items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-brand-primary" />
            <span className="truncate">{city || "Select City"}</span>
          </span>
          <ChevronDown
            className={`h-4 w-4 shrink-0 text-brand-ink-muted transition-transform ${
              openMenu === "city" ? "rotate-180" : ""
            }`}
          />
        </button>

        {openMenu === "city" ? (
          <ul
            role="listbox"
            aria-label="Cities"
            className="absolute left-0 top-full z-50 mt-2 max-h-72 w-full min-w-[190px] overflow-y-auto rounded-2xl border border-brand-border bg-brand-surface p-1.5 shadow-xl"
          >
            <li>
              <button
                type="button"
                onClick={() => {
                  setCity("");
                  setOpenMenu(null);
                }}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                  city === ""
                    ? "bg-brand-primary-soft font-semibold text-brand-primary"
                    : "text-brand-ink-secondary hover:bg-brand-surface-subtle hover:text-brand-ink"
                }`}
              >
                <span>All Cities</span>
                {city === "" ? (
                  <Check className="h-4 w-4 text-brand-accent" />
                ) : null}
              </button>
            </li>
            {cities.map((c) => (
              <li key={c}>
                <button
                  type="button"
                  onClick={() => {
                    setCity(c);
                    setOpenMenu(null);
                  }}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                    city === c
                      ? "bg-brand-primary-soft font-semibold text-brand-primary"
                      : "text-brand-ink-secondary hover:bg-brand-surface-subtle hover:text-brand-ink"
                  }`}
                >
                  <span>{c}</span>
                  {city === c ? (
                    <Check className="h-4 w-4 text-brand-accent" />
                  ) : null}
                </button>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      {/* Select Service Custom Dropdown */}
      <div className="relative sm:w-48">
        <button
          type="button"
          onClick={() =>
            setOpenMenu((prev) => (prev === "service" ? null : "service"))
          }
          aria-haspopup="listbox"
          aria-expanded={openMenu === "service"}
          className="flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-brand-ink transition-colors hover:bg-brand-surface-subtle sm:rounded-none sm:py-2"
        >
          <span className="flex min-w-0 items-center gap-2">
            <Users className="h-4 w-4 shrink-0 text-brand-primary" />
            <span className="truncate">
              {service ? SERVICE_TYPE_META[service].label : "Select Service"}
            </span>
          </span>
          <ChevronDown
            className={`h-4 w-4 shrink-0 text-brand-ink-muted transition-transform ${
              openMenu === "service" ? "rotate-180" : ""
            }`}
          />
        </button>

        {openMenu === "service" ? (
          <ul
            role="listbox"
            aria-label="Services"
            className="absolute left-0 top-full z-50 mt-2 w-full min-w-[215px] overflow-hidden rounded-2xl border border-brand-border bg-brand-surface p-1.5 shadow-xl"
          >
            <li>
              <button
                type="button"
                onClick={() => {
                  setService("");
                  setOpenMenu(null);
                }}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                  service === ""
                    ? "bg-brand-primary-soft font-semibold text-brand-primary"
                    : "text-brand-ink-secondary hover:bg-brand-surface-subtle hover:text-brand-ink"
                }`}
              >
                <span>All Services</span>
                {service === "" ? (
                  <Check className="h-4 w-4 text-brand-accent" />
                ) : null}
              </button>
            </li>
            {serviceKeys.map((key) => (
              <li key={key}>
                <button
                  type="button"
                  onClick={() => {
                    setService(key);
                    setOpenMenu(null);
                  }}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                    service === key
                      ? "bg-brand-primary-soft font-semibold text-brand-primary"
                      : "text-brand-ink-secondary hover:bg-brand-surface-subtle hover:text-brand-ink"
                  }`}
                >
                  <span>{SERVICE_TYPE_META[key].label}</span>
                  {service === key ? (
                    <Check className="h-4 w-4 text-brand-accent" />
                  ) : null}
                </button>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      {/* Search Button */}
      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-accent px-5 py-2.5 text-sm font-semibold text-brand-ink-on-dark transition-colors hover:bg-brand-accent-hover sm:rounded-full sm:px-6"
      >
        <Search className="h-4 w-4" />
        <span>Search</span>
      </button>
    </form>
  );
}
