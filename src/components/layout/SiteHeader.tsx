"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  Home,
  Info,
  MapPin,
  Menu,
  ShieldCheck,
  Star,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { siteConfig } from "@/config/site";

const DROPDOWN_MENUS = {
  nikahKhwans: [
    { label: "All Nikah Khawans", href: "/nikah-khawans" },
    { label: "Lahore", href: "/traditional-nikah/lahore" },
    { label: "Karachi", href: "/traditional-nikah/karachi" },
    { label: "Islamabad", href: "/traditional-nikah/islamabad" },
    { label: "Rawalpindi", href: "/traditional-nikah/rawalpindi" },
    { label: "Faisalabad", href: "/traditional-nikah/faisalabad" },
    { label: "Multan", href: "/traditional-nikah/multan" },
  ],
  services: [
    { label: "Traditional Nikah", href: "/traditional-nikah" },
    { label: "Online Nikah", href: "/online-nikah" },
    { label: "Court Marriage", href: "/court-marriage" },
  ],
  cities: [
    { label: "Lahore", href: "/lahore" },
    { label: "Karachi", href: "/karachi" },
    { label: "Islamabad", href: "/islamabad" },
    { label: "Rawalpindi", href: "/rawalpindi" },
    { label: "Faisalabad", href: "/faisalabad" },
    { label: "Multan", href: "/multan" },
  ],
  resources: [
    { label: "All Articles & Guides", href: "/resources" },
    {
      label: "Online Nikah Guide",
      href: "/resources/complete-guide-to-online-nikah-in-pakistan",
    },
    {
      label: "Verify a Nikah Khawan",
      href: "/resources/how-to-verify-nikah-khwan-license-pakistan",
    },
    {
      label: "NADRA MRC Checklist",
      href: "/resources/nadra-marriage-registration-certificate-mrc-guide",
    },
  ],
};

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHomeActive = pathname === "/";
  const isKhawansActive = pathname.startsWith("/nikah-khawans");
  const isServicesActive =
    pathname.startsWith("/traditional-nikah") ||
    pathname.startsWith("/online-nikah") ||
    pathname.startsWith("/court-marriage");
  const isCitiesActive = [
    "/lahore",
    "/karachi",
    "/islamabad",
    "/rawalpindi",
    "/faisalabad",
    "/multan",
  ].includes(pathname);
  const isAboutActive = pathname === "/about-us";
  const isResourcesActive = pathname.startsWith("/resources");
  const isReviewsActive = pathname === "/reviews";

  const activeNavClass =
    "border-b-2 border-brand-accent pb-1 text-sm font-semibold text-brand-ink";
  const inactiveNavClass =
    "pb-1 text-sm font-medium text-brand-ink-secondary transition-colors hover:text-brand-primary";
  const [openSection, setOpenSection] = useState<
    "nikahKhwans" | "services" | "cities" | "resources" | null
  >("services");

  useEffect(() => {
    if (!mobileOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setMobileOpen(false);
    }
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-brand-border bg-brand-bg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Link
            href="/"
            aria-label={`${siteConfig.name} home`}
            className="shrink-0"
          >
            <BrandLogo
              variant="full"
              surface="light"
              size="lg"
              className="h-11 sm:h-12"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            <Link
              href="/"
              className={`inline-flex items-center gap-1.5 ${
                isHomeActive ? activeNavClass : inactiveNavClass
              }`}
            >
              <Home className="h-3.5 w-3.5 text-brand-primary" />
              <span>Home</span>
            </Link>

            <div className="group relative">
              <Link
                href="/nikah-khawans"
                className={`inline-flex items-center gap-1 ${
                  isKhawansActive ? activeNavClass : inactiveNavClass
                }`}
              >
                <span>Nikah Khawans</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </Link>
              <div className="invisible absolute left-0 top-full z-50 w-52 pt-2 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
                <div className="rounded-xl border border-brand-border bg-brand-surface p-2 shadow-lg">
                  {DROPDOWN_MENUS.nikahKhwans.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="block rounded-lg px-3 py-2 text-sm text-brand-ink-secondary transition-colors hover:bg-brand-surface-subtle hover:text-brand-primary"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="group relative">
              <Link
                href="/#services"
                className={`inline-flex items-center gap-1 ${
                  isServicesActive ? activeNavClass : inactiveNavClass
                }`}
              >
                <span>Our Services</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </Link>
              <div className="invisible absolute left-0 top-full z-50 w-52 pt-2 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
                <div className="rounded-xl border border-brand-border bg-brand-surface p-2 shadow-lg">
                  {DROPDOWN_MENUS.services.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="block rounded-lg px-3 py-2 text-sm text-brand-ink-secondary transition-colors hover:bg-brand-surface-subtle hover:text-brand-primary"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="group relative">
              <Link
                href="/#cities"
                className={`inline-flex items-center gap-1 ${
                  isCitiesActive ? activeNavClass : inactiveNavClass
                }`}
              >
                <span>Cities</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </Link>
              <div className="invisible absolute left-0 top-full z-50 w-48 pt-2 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
                <div className="rounded-xl border border-brand-border bg-brand-surface p-2 shadow-lg">
                  {DROPDOWN_MENUS.cities.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="block rounded-lg px-3 py-2 text-sm text-brand-ink-secondary transition-colors hover:bg-brand-surface-subtle hover:text-brand-primary"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link
              href="/about-us"
              className={isAboutActive ? activeNavClass : inactiveNavClass}
            >
              About Us
            </Link>

            <div className="group relative">
              <Link
                href="/resources"
                className={`inline-flex items-center gap-1 ${
                  isResourcesActive ? activeNavClass : inactiveNavClass
                }`}
              >
                <span>Resources</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </Link>
              <div className="invisible absolute left-0 top-full z-50 w-52 pt-2 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
                <div className="rounded-xl border border-brand-border bg-brand-surface p-2 shadow-lg">
                  {DROPDOWN_MENUS.resources.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="block rounded-lg px-3 py-2 text-sm text-brand-ink-secondary transition-colors hover:bg-brand-surface-subtle hover:text-brand-primary"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link
              href="/reviews"
              className={isReviewsActive ? activeNavClass : inactiveNavClass}
            >
              Reviews
            </Link>
          </nav>

          {/* Mobile Sidebar Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex items-center justify-center rounded-xl border border-brand-border bg-brand-surface p-2.5 text-brand-primary shadow-xs transition-colors hover:bg-brand-surface-warm lg:hidden"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Mobile Slide-Over Sidebar Drawer */}
      {mobileOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation drawer"
          className="fixed inset-0 z-50 flex justify-end lg:hidden"
        >
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-brand-primary-deep/70 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileOpen(false)}
          />

          {/* Sidebar Panel */}
          <aside className="relative z-10 flex h-full w-80 max-w-[86vw] flex-col border-l border-brand-border bg-brand-bg text-brand-ink shadow-2xl">
            <div className="flex items-center justify-between border-b border-brand-border px-5 py-4">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                aria-label={`${siteConfig.name} home`}
              >
                <BrandLogo
                  variant="full"
                  surface="light"
                  size="sm"
                  className="h-9 w-auto"
                />
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg border border-brand-border bg-brand-surface p-2 text-brand-ink-secondary transition-colors hover:text-brand-ink"
                aria-label="Close navigation menu"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav
              aria-label="Mobile navigation"
              className="flex-1 space-y-1.5 overflow-y-auto px-4 py-5"
            >
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 rounded-xl bg-brand-primary-soft px-3.5 py-2.5 text-sm font-semibold text-brand-primary"
              >
                <Home className="h-4 w-4" />
                <span>Home</span>
              </Link>

              {/* Nikah Khawans Accordion */}
              <div className="rounded-xl border border-brand-border bg-brand-surface">
                <button
                  type="button"
                  onClick={() =>
                    setOpenSection((p) =>
                      p === "nikahKhwans" ? null : "nikahKhwans"
                    )
                  }
                  className="flex w-full items-center justify-between px-3.5 py-2.5 text-sm font-medium text-brand-ink"
                >
                  <span className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 text-brand-accent" />
                    <span>Nikah Khawans</span>
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-brand-ink-muted transition-transform ${
                      openSection === "nikahKhwans" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openSection === "nikahKhwans" ? (
                  <div className="space-y-0.5 pb-2 pl-10 pr-3">
                    {DROPDOWN_MENUS.nikahKhwans.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="block rounded-lg px-2.5 py-1.5 text-xs font-medium text-brand-ink-secondary hover:bg-brand-surface-subtle hover:text-brand-primary"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>

              {/* Our Services Accordion */}
              <div className="rounded-xl border border-brand-border bg-brand-surface">
                <button
                  type="button"
                  onClick={() =>
                    setOpenSection((p) => (p === "services" ? null : "services"))
                  }
                  className="flex w-full items-center justify-between px-3.5 py-2.5 text-sm font-medium text-brand-ink"
                >
                  <span className="flex items-center gap-3">
                    <ShieldCheck className="h-4 w-4 text-brand-accent" />
                    <span>Our Services</span>
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-brand-ink-muted transition-transform ${
                      openSection === "services" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openSection === "services" ? (
                  <div className="space-y-0.5 pb-2 pl-10 pr-3">
                    {DROPDOWN_MENUS.services.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="block rounded-lg px-2.5 py-1.5 text-xs font-medium text-brand-ink-secondary hover:bg-brand-surface-subtle hover:text-brand-primary"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>

              {/* Cities Accordion */}
              <div className="rounded-xl border border-brand-border bg-brand-surface">
                <button
                  type="button"
                  onClick={() =>
                    setOpenSection((p) => (p === "cities" ? null : "cities"))
                  }
                  className="flex w-full items-center justify-between px-3.5 py-2.5 text-sm font-medium text-brand-ink"
                >
                  <span className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 text-brand-accent" />
                    <span>Cities</span>
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-brand-ink-muted transition-transform ${
                      openSection === "cities" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openSection === "cities" ? (
                  <div className="space-y-0.5 pb-2 pl-10 pr-3">
                    {DROPDOWN_MENUS.cities.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="block rounded-lg px-2.5 py-1.5 text-xs font-medium text-brand-ink-secondary hover:bg-brand-surface-subtle hover:text-brand-primary"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>

              <Link
                href="/about-us"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 rounded-xl border border-brand-border bg-brand-surface px-3.5 py-2.5 text-sm font-medium text-brand-ink transition-colors hover:bg-brand-surface-subtle hover:text-brand-primary"
              >
                <Info className="h-4 w-4 text-brand-accent" />
                <span>About Us</span>
              </Link>

              {/* Resources Accordion */}
              <div className="rounded-xl border border-brand-border bg-brand-surface">
                <button
                  type="button"
                  onClick={() =>
                    setOpenSection((p) =>
                      p === "resources" ? null : "resources"
                    )
                  }
                  className="flex w-full items-center justify-between px-3.5 py-2.5 text-sm font-medium text-brand-ink"
                >
                  <span className="flex items-center gap-3">
                    <BookOpen className="h-4 w-4 text-brand-accent" />
                    <span>Resources</span>
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-brand-ink-muted transition-transform ${
                      openSection === "resources" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openSection === "resources" ? (
                  <div className="space-y-0.5 pb-2 pl-10 pr-3">
                    {DROPDOWN_MENUS.resources.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="block rounded-lg px-2.5 py-1.5 text-xs font-medium text-brand-ink-secondary hover:bg-brand-surface-subtle hover:text-brand-primary"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>

              <Link
                href="/reviews"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 rounded-xl border border-brand-border bg-brand-surface px-3.5 py-2.5 text-sm font-medium text-brand-ink transition-colors hover:bg-brand-surface-subtle hover:text-brand-primary"
              >
                <Star className="h-4 w-4 text-brand-accent" />
                <span>Reviews</span>
              </Link>
            </nav>

            {/* Drawer Footer CTA */}
            <div className="border-t border-brand-border p-4">
              <Link
                href="/nikah-khawans"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-accent px-4 py-2.5 text-sm font-semibold text-brand-ink-on-dark transition-colors hover:bg-brand-accent-hover"
              >
                <span>Browse Nikah Khawans</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>
      ) : null}
    </>
  );
}
