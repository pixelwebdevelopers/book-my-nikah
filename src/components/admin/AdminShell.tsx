"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Search,
  Settings,
  UserPlus,
  Users,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";

interface AdminShellProps {
  children: React.ReactNode;
  adminName?: string;
  adminEmail?: string;
}

const NAV_ITEMS = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/nikah-khwans", label: "Nikah Khawans", icon: Users },
  { href: "/admin/nikah-khwans/new", label: "Add Nikah Khawan", icon: UserPlus },
  { href: "/admin/analytics", label: "Visitor & Lead Stats", icon: BarChart3 },
  { href: "/admin/seo-insights", label: "SEO & Search Console", icon: Search },
  { href: "/admin/support", label: "Contact Support", icon: MessageSquare },
  { href: "/admin/settings", label: "Settings & GA4", icon: Settings },
];

export function AdminShell({
  children,
  adminName,
  adminEmail,
}: AdminShellProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [resolvedUser, setResolvedUser] = useState<{
    name: string;
    email: string;
  } | null>(
    adminName ? { name: adminName, email: adminEmail || "" } : null
  );

  const isLoginPage = pathname?.startsWith("/admin/login");

  useEffect(() => {
    if (adminName || isLoginPage) return;
    let active = true;
    fetch("/api/admin/me")
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (!active || !json?.user) return;
        setResolvedUser({
          name: json.user.name || "Admin",
          email: json.user.email || "",
        });
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [adminName, isLoginPage]);

  if (isLoginPage) {
    return <>{children}</>;
  }

  const displayName = resolvedUser?.name || "Admin";
  const displayEmail = resolvedUser?.email || "";

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await fetch("/api/admin/logout", {
        method: "POST",
        credentials: "same-origin",
        cache: "no-store",
      });
    } finally {
      setMobileOpen(false);
      window.location.assign("/admin/login");
    }
  }

  function isActive(href: string) {
    if (href === "/admin") return pathname === "/admin";
    if (href === "/admin/nikah-khwans") {
      return (
        pathname === "/admin/nikah-khwans" ||
        (pathname.startsWith("/admin/nikah-khwans/") &&
          pathname !== "/admin/nikah-khwans/new")
      );
    }
    return pathname.startsWith(href);
  }

  const sidebarContent = (
    <div className="flex h-full flex-col bg-brand-primary text-brand-ink-on-dark">
      <div className="relative flex min-h-16 items-center justify-center border-b border-brand-primary-hover px-4 py-3">
        <Link href="/admin" className="flex w-full items-center justify-center">
          <BrandLogo
            variant="full"
            surface="dark"
            size="lg"
            className="h-auto w-full"
          />
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="absolute right-3 top-3 rounded-lg p-1.5 text-brand-ink-on-dark-muted hover:bg-brand-primary-hover hover:text-brand-ink-on-dark lg:hidden"
          aria-label="Close navigation"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4" aria-label="Admin navigation">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? "bg-brand-accent text-brand-ink-on-dark"
                  : "text-brand-ink-on-dark-muted hover:bg-brand-primary-hover hover:text-brand-ink-on-dark"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-brand-primary-hover p-3">
        <Link
          href="/"
          target="_blank"
          className="mb-2 flex items-center justify-between rounded-lg px-3 py-2 text-xs font-medium text-brand-ink-on-dark-muted transition-colors hover:bg-brand-primary-hover hover:text-brand-ink-on-dark"
        >
          <span>View Public Website</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </Link>
        <div className="flex items-center justify-between rounded-lg bg-brand-primary-deep/70 px-3 py-2.5">
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-brand-ink-on-dark">
              {displayName}
            </p>
            {displayEmail ? (
              <p className="truncate text-[11px] text-brand-ink-on-dark-muted">
                {displayEmail}
              </p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            title="Sign out"
            className="ml-2 rounded-md p-1.5 text-brand-ink-on-dark-muted transition-colors hover:bg-brand-primary-hover hover:text-brand-ink-on-dark disabled:opacity-50"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-brand-bg text-brand-ink">
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 lg:fixed lg:inset-y-0 lg:left-0 lg:block">
        {sidebarContent}
      </aside>

      {/* Mobile drawer */}
      {mobileOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-brand-primary-deep/60 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 w-64 max-w-[80vw]">
            {sidebarContent}
          </aside>
        </div>
      ) : null}

      {/* Main workspace */}
      <div className="flex min-w-0 flex-1 flex-col lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-brand-border bg-brand-surface px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-lg border border-brand-border p-2 text-brand-ink-secondary hover:bg-brand-surface-subtle lg:hidden"
              aria-label="Open navigation"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="text-sm font-medium text-brand-ink-secondary">
              Nikah Khawan Marketplace Console
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/admin/nikah-khwans/new"
              className="inline-flex items-center gap-1.5 rounded-lg bg-brand-accent px-3 py-2 text-xs font-semibold text-brand-ink-on-dark transition-colors hover:bg-brand-accent-hover sm:text-sm"
            >
              <UserPlus className="h-4 w-4" />
              <span className="hidden sm:inline">Add Nikah Khawan</span>
              <span className="sm:hidden">Add</span>
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
