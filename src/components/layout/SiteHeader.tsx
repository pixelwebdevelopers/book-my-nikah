"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Home, Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { siteConfig } from "@/config/site";

const DROPDOWN_MENUS = {
  nikahKhwans: [
    { label: "All Nikah Khwans", href: "/nikah-khwans" },
    { label: "Lahore", href: "/nikah-khwans?city=Lahore" },
    { label: "Karachi", href: "/nikah-khwans?city=Karachi" },
    { label: "Islamabad", href: "/nikah-khwans?city=Islamabad" },
    { label: "Faisalabad", href: "/nikah-khwans?city=Faisalabad" },
  ],
  services: [
    {
      label: "Traditional Nikah",
      href: "/nikah-khwans?service=TRADITIONAL_NIKAH",
    },
    { label: "Online Nikah", href: "/nikah-khwans?service=ONLINE_NIKAH" },
    { label: "Court Marriage", href: "/nikah-khwans?service=COURT_MARRIAGE" },
    { label: "Special Packages", href: "/#services" },
  ],
  resources: [
    { label: "Nikah Checklist", href: "/#faq" },
    { label: "Court Marriage Guide", href: "/#services" },
    { label: "Online Nikah Process", href: "/#faq" },
  ],
};

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-brand-border bg-brand-bg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label={`${siteConfig.name} home`}
          className="shrink-0"
        >
          <BrandLogo variant="full" surface="light" size="lg" className="h-11 sm:h-12" />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 border-b-2 border-brand-accent pb-1 text-sm font-semibold text-brand-ink"
          >
            <Home className="h-3.5 w-3.5 text-brand-primary" />
            <span>Home</span>
          </Link>

          <div className="group relative">
            <Link
              href="/nikah-khwans"
              className="inline-flex items-center gap-1 pb-1 text-sm font-medium text-brand-ink-secondary transition-colors hover:text-brand-primary"
            >
              <span>Nikah Khwans</span>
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
              className="inline-flex items-center gap-1 pb-1 text-sm font-medium text-brand-ink-secondary transition-colors hover:text-brand-primary"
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

          <Link
            href="/#cities"
            className="pb-1 text-sm font-medium text-brand-ink-secondary transition-colors hover:text-brand-primary"
          >
            About Us
          </Link>

          <div className="group relative">
            <Link
              href="/#faq"
              className="inline-flex items-center gap-1 pb-1 text-sm font-medium text-brand-ink-secondary transition-colors hover:text-brand-primary"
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
            href="/#reviews"
            className="pb-1 text-sm font-medium text-brand-ink-secondary transition-colors hover:text-brand-primary"
          >
            Reviews
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-brand-border bg-brand-surface p-2 text-brand-ink lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-brand-border bg-brand-surface px-4 py-4 lg:hidden"
        >
          <div className="space-y-1">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 rounded-lg bg-brand-primary-soft px-3 py-2.5 text-sm font-semibold text-brand-primary"
            >
              <Home className="h-4 w-4" />
              <span>Home</span>
            </Link>
            <Link
              href="/nikah-khwans"
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-brand-ink hover:bg-brand-surface-subtle"
            >
              Nikah Khwans
            </Link>
            <Link
              href="/#services"
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-brand-ink hover:bg-brand-surface-subtle"
            >
              Our Services
            </Link>
            <Link
              href="/#cities"
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-brand-ink hover:bg-brand-surface-subtle"
            >
              About Us
            </Link>
            <Link
              href="/#faq"
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-brand-ink hover:bg-brand-surface-subtle"
            >
              Resources
            </Link>
            <Link
              href="/#reviews"
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-brand-ink hover:bg-brand-surface-subtle"
            >
              Reviews
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
