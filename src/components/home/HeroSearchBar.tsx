"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, MapPin, Search, Users } from "lucide-react";
import { SERVICE_TYPE_META, type ServiceTypeKey } from "@/lib/nikah-khwan";

interface HeroSearchBarProps {
  cities: string[];
}

export function HeroSearchBar({ cities }: HeroSearchBarProps) {
  const router = useRouter();
  const [city, setCity] = useState("");
  const [service, setService] = useState("");

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (city) params.set("city", city);
    if (service) params.set("service", service);
    const qs = params.toString();
    router.push(qs ? `/nikah-khwans?${qs}` : "/nikah-khwans");
  }

  return (
    <form
      onSubmit={handleSearch}
      role="search"
      aria-label="Find a Nikah Khwan"
      className="mt-7 flex w-full max-w-2xl flex-col gap-2 rounded-2xl border border-brand-border bg-brand-surface p-2 shadow-xl sm:flex-row sm:items-center sm:rounded-full sm:p-2"
    >
      {/* Select City */}
      <div className="relative flex flex-1 items-center border-b border-brand-border px-3 py-2 sm:border-b-0 sm:border-r sm:py-1.5">
        <MapPin className="mr-2.5 h-4 w-4 shrink-0 text-brand-primary" />
        <select
          aria-label="Select City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="w-full appearance-none bg-transparent pr-6 text-sm font-medium text-brand-ink focus:outline-none"
        >
          <option value="">Select City</option>
          {cities.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 h-4 w-4 text-brand-ink-muted" />
      </div>

      {/* Select Service */}
      <div className="relative flex flex-1 items-center px-3 py-2 sm:py-1.5">
        <Users className="mr-2.5 h-4 w-4 shrink-0 text-brand-primary" />
        <select
          aria-label="Select Service"
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="w-full appearance-none bg-transparent pr-6 text-sm font-medium text-brand-ink focus:outline-none"
        >
          <option value="">Select Service</option>
          {(Object.keys(SERVICE_TYPE_META) as ServiceTypeKey[]).map((key) => (
            <option key={key} value={key}>
              {SERVICE_TYPE_META[key].label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 h-4 w-4 text-brand-ink-muted" />
      </div>

      {/* Search Button */}
      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-accent px-6 py-3 text-sm font-semibold text-brand-ink-on-dark transition-colors hover:bg-brand-accent-hover sm:rounded-full sm:px-7"
      >
        <Search className="h-4 w-4" />
        <span>Search</span>
      </button>
    </form>
  );
}
