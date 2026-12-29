"use client";

import { useCallback, useEffect, useState } from "react";
import {
  AlertCircle,
  BarChart3,
  Globe,
  Laptop,
  MapPin,
  MousePointerClick,
  RefreshCw,
  Search,
  Smartphone,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import type { Ga4Insights, GscInsights } from "@/lib/google-apis";

interface InsightsResponse {
  period: string;
  startDate: string;
  endDate: string;
  gsc: GscInsights;
  ga4: Ga4Insights;
}

function formatDuration(seconds: number): string {
  if (!seconds || seconds <= 0) return "0s";
  const mins = Math.floor(seconds / 60);
  const secs = Math.round(seconds % 60);
  return mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;
}

type InsightsPeriod = "today" | "yesterday" | "7d" | "30d" | "90d";

export function AdminGoogleInsightsView() {
  const [period, setPeriod] = useState<InsightsPeriod>("30d");
  const [data, setData] = useState<InsightsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [querySearch, setQuerySearch] = useState("");

  const loadData = useCallback(async (selectedPeriod: InsightsPeriod) => {
    setLoading(true);
    try {
      const res = await fetch(
        `/api/admin/google-insights?period=${selectedPeriod}`
      );
      if (res.ok) {
        const json = (await res.json()) as InsightsResponse;
        setData(json);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData(period);
  }, [period, loadData]);

  const gsc = data?.gsc;
  const ga4 = data?.ga4;

  const filteredQueries = (gsc?.queries || []).filter((q) =>
    q.query.toLowerCase().includes(querySearch.trim().toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Header & Controls */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-brand-ink">
            SEO, Search Console &amp; GA4 Insights
          </h1>
          <p className="mt-1 text-sm text-brand-ink-secondary">
            Live keywords, impressions, clicks, CTR, and city/country audience
            breakdown from Google Search Console &amp; Google Analytics 4.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center rounded-lg border border-brand-border bg-white p-1">
            {(
              [
                { id: "today", label: "Today" },
                { id: "yesterday", label: "Yesterday" },
                { id: "7d", label: "7D" },
                { id: "30d", label: "30D" },
                { id: "90d", label: "90D" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setPeriod(opt.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  period === opt.id
                    ? "bg-brand-accent text-white"
                    : "text-brand-ink-secondary hover:bg-brand-surface-warm"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => loadData(period)}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-lg border border-brand-border bg-white px-3 py-2 text-xs font-medium text-brand-ink hover:bg-brand-surface-warm disabled:opacity-60"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
            />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Setup Guide Banner when not configured */}
      {!loading && (!gsc?.configured || !ga4?.configured) ? (
        <div className="rounded-2xl border border-brand-accent/40 bg-brand-surface-warm p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-brand-accent-ink" />
            <div className="space-y-2 text-sm">
              <h2 className="font-semibold text-brand-ink">
                Connect Google Search Console &amp; Google Analytics 4
              </h2>
              <p className="text-brand-ink-secondary">
                To display live Search Console keywords and GA4 city/country
                traffic here after deployment, add these environment variables in
                your hosting environment (`.env`):
              </p>
              <ul className="list-disc space-y-1 pl-5 font-mono text-xs text-brand-ink">
                <li>GOOGLE_SERVICE_ACCOUNT_EMAIL</li>
                <li>GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY</li>
                <li>
                  GOOGLE_SEARCH_CONSOLE_SITE_URL (e.g.{" "}
                  <code>sc-domain:bookmynikah.com</code> or{" "}
                  <code>https://bookmynikah.com/</code>)
                </li>
                <li>GA4_PROPERTY_ID (numeric GA4 property ID)</li>
              </ul>
              <p className="text-xs text-brand-ink-muted">
                Status: Search Console{" "}
                <strong>
                  {gsc?.configured ? "Connected" : "Not configured"}
                </strong>{" "}
                · GA4{" "}
                <strong>
                  {ga4?.configured ? "Connected" : "Not configured"}
                </strong>
              </p>
            </div>
          </div>
        </div>
      ) : null}

      {/* ===================== GOOGLE SEARCH CONSOLE ===================== */}
      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-serif text-xl font-bold text-brand-ink">
              Google Search Console Performance
            </h2>
            {gsc?.siteUrl ? (
              <p className="text-xs text-brand-ink-muted">
                Property: {gsc.siteUrl} ({data?.startDate} to {data?.endDate})
              </p>
            ) : null}
          </div>
        </div>

        {gsc?.error ? (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-800">
            Search Console API Error: {gsc.error}
          </div>
        ) : null}

        {/* GSC KPI Cards */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-2xl border border-brand-border bg-white p-5">
            <div className="flex items-center justify-between text-xs font-medium text-brand-ink-muted">
              <span>Total Clicks</span>
              <MousePointerClick className="h-4 w-4 text-brand-primary" />
            </div>
            <p className="mt-2 font-serif text-2xl font-bold tabular-nums text-brand-ink">
              {loading ? "—" : (gsc?.summary.clicks ?? 0).toLocaleString()}
            </p>
          </div>

          <div className="rounded-2xl border border-brand-border bg-white p-5">
            <div className="flex items-center justify-between text-xs font-medium text-brand-ink-muted">
              <span>Total Impressions</span>
              <Search className="h-4 w-4 text-brand-accent-ink" />
            </div>
            <p className="mt-2 font-serif text-2xl font-bold tabular-nums text-brand-ink">
              {loading ? "—" : (gsc?.summary.impressions ?? 0).toLocaleString()}
            </p>
          </div>

          <div className="rounded-2xl border border-brand-border bg-white p-5">
            <div className="flex items-center justify-between text-xs font-medium text-brand-ink-muted">
              <span>Average CTR</span>
              <TrendingUp className="h-4 w-4 text-brand-whatsapp" />
            </div>
            <p className="mt-2 font-serif text-2xl font-bold tabular-nums text-brand-ink">
              {loading
                ? "—"
                : `${((gsc?.summary.ctr ?? 0) * 100).toFixed(2)}%`}
            </p>
          </div>

          <div className="rounded-2xl border border-brand-border bg-white p-5">
            <div className="flex items-center justify-between text-xs font-medium text-brand-ink-muted">
              <span>Avg Position</span>
              <BarChart3 className="h-4 w-4 text-brand-primary" />
            </div>
            <p className="mt-2 font-serif text-2xl font-bold tabular-nums text-brand-ink">
              {loading
                ? "—"
                : (gsc?.summary.position ?? 0) > 0
                  ? gsc!.summary.position.toFixed(1)
                  : "—"}
            </p>
          </div>
        </div>

        {/* Top Keywords (Search Queries) */}
        <div className="rounded-2xl border border-brand-border bg-white p-5 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-serif text-lg font-bold text-brand-ink">
                Top Search Keywords (Queries)
              </h3>
              <p className="text-xs text-brand-ink-muted">
                Keywords driving impressions &amp; clicks — items in positions
                4–20 with high impressions are marked as Quick Wins.
              </p>
            </div>
            <input
              type="search"
              value={querySearch}
              onChange={(e) => setQuerySearch(e.target.value)}
              placeholder="Filter keywords..."
              className="w-full rounded-lg border border-brand-border bg-brand-bg px-3 py-1.5 text-xs text-brand-ink sm:w-56"
            />
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left text-xs sm:text-sm">
              <thead className="border-b border-brand-border text-brand-ink-muted">
                <tr>
                  <th className="py-2.5 pr-4 font-semibold">Keyword</th>
                  <th className="px-3 py-2.5 text-right font-semibold">
                    Clicks
                  </th>
                  <th className="px-3 py-2.5 text-right font-semibold">
                    Impressions
                  </th>
                  <th className="px-3 py-2.5 text-right font-semibold">CTR</th>
                  <th className="pl-3 py-2.5 text-right font-semibold">
                    Position
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border">
                {filteredQueries.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-6 text-center text-xs text-brand-ink-muted"
                    >
                      {gsc?.configured
                        ? "No keyword data returned for this date range yet."
                        : "Connect Google Search Console to view live search keywords."}
                    </td>
                  </tr>
                ) : (
                  filteredQueries.map((row) => {
                    const isQuickWin =
                      row.position >= 4 &&
                      row.position <= 20 &&
                      row.impressions >= 50;
                    return (
                      <tr key={row.query}>
                        <td className="py-2.5 pr-4 font-medium text-brand-ink">
                          <div className="flex items-center gap-2">
                            <span>{row.query}</span>
                            {isQuickWin ? (
                              <span className="inline-flex items-center gap-1 rounded-full bg-brand-accent-soft px-2 py-0.5 text-[10px] font-semibold text-brand-accent-ink">
                                <Sparkles className="h-2.5 w-2.5" />
                                Quick Win
                              </span>
                            ) : null}
                          </div>
                        </td>
                        <td className="px-3 py-2.5 text-right tabular-nums">
                          {row.clicks.toLocaleString()}
                        </td>
                        <td className="px-3 py-2.5 text-right tabular-nums">
                          {row.impressions.toLocaleString()}
                        </td>
                        <td className="px-3 py-2.5 text-right tabular-nums">
                          {(row.ctr * 100).toFixed(1)}%
                        </td>
                        <td className="pl-3 py-2.5 text-right font-semibold tabular-nums">
                          {row.position.toFixed(1)}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Pages & Devices */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="rounded-2xl border border-brand-border bg-white p-5 sm:p-6 lg:col-span-8">
            <h3 className="font-serif text-lg font-bold text-brand-ink">
              Top Pages in Google Search
            </h3>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[520px] border-collapse text-left text-xs sm:text-sm">
                <thead className="border-b border-brand-border text-brand-ink-muted">
                  <tr>
                    <th className="py-2 pr-3 font-semibold">Page URL</th>
                    <th className="px-2 py-2 text-right font-semibold">
                      Clicks
                    </th>
                    <th className="px-2 py-2 text-right font-semibold">
                      Impr.
                    </th>
                    <th className="px-2 py-2 text-right font-semibold">CTR</th>
                    <th className="pl-2 py-2 text-right font-semibold">Pos.</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {(gsc?.pages || []).length === 0 ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="py-6 text-center text-xs text-brand-ink-muted"
                      >
                        No page performance data yet.
                      </td>
                    </tr>
                  ) : (
                    (gsc?.pages || []).map((p) => (
                      <tr key={p.page}>
                        <td className="max-w-xs truncate py-2 pr-3 font-mono text-xs text-brand-primary">
                          {p.page.replace(/^https?:\/\/[^/]+/, "") || "/"}
                        </td>
                        <td className="px-2 py-2 text-right tabular-nums">
                          {p.clicks.toLocaleString()}
                        </td>
                        <td className="px-2 py-2 text-right tabular-nums">
                          {p.impressions.toLocaleString()}
                        </td>
                        <td className="px-2 py-2 text-right tabular-nums">
                          {(p.ctr * 100).toFixed(1)}%
                        </td>
                        <td className="pl-2 py-2 text-right tabular-nums">
                          {p.position.toFixed(1)}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-2xl border border-brand-border bg-white p-5 sm:p-6 lg:col-span-4">
            <h3 className="font-serif text-lg font-bold text-brand-ink">
              Search Devices
            </h3>
            <div className="mt-4 space-y-3">
              {(gsc?.devices || []).length === 0 ? (
                <p className="text-xs text-brand-ink-muted">
                  No device breakdown yet.
                </p>
              ) : (
                (gsc?.devices || []).map((d) => (
                  <div
                    key={d.device}
                    className="flex items-center justify-between rounded-xl border border-brand-border bg-brand-bg p-3 text-xs"
                  >
                    <span className="inline-flex items-center gap-2 font-semibold capitalize text-brand-ink">
                      {d.device.toLowerCase() === "mobile" ? (
                        <Smartphone className="h-4 w-4 text-brand-primary" />
                      ) : (
                        <Laptop className="h-4 w-4 text-brand-accent-ink" />
                      )}
                      {d.device.toLowerCase()}
                    </span>
                    <span className="tabular-nums text-brand-ink-secondary">
                      {d.clicks.toLocaleString()} clicks ·{" "}
                      {d.impressions.toLocaleString()} impr
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ===================== GOOGLE ANALYTICS 4 ===================== */}
      <section className="space-y-5 border-t border-brand-border pt-8">
        <div>
          <h2 className="font-serif text-xl font-bold text-brand-ink">
            Google Analytics 4 (Cities, Countries &amp; Traffic)
          </h2>
          {ga4?.propertyId ? (
            <p className="text-xs text-brand-ink-muted">
              GA4 Property ID: {ga4.propertyId} ({data?.startDate} to{" "}
              {data?.endDate})
            </p>
          ) : null}
        </div>

        {ga4?.error ? (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-800">
            GA4 API Error: {ga4.error}
          </div>
        ) : null}

        {/* GA4 KPI Cards */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-2xl border border-brand-border bg-white p-5">
            <div className="flex items-center justify-between text-xs font-medium text-brand-ink-muted">
              <span>Active Users</span>
              <Users className="h-4 w-4 text-brand-primary" />
            </div>
            <p className="mt-2 font-serif text-2xl font-bold tabular-nums text-brand-ink">
              {loading
                ? "—"
                : (ga4?.summary.activeUsers ?? 0).toLocaleString()}
            </p>
          </div>

          <div className="rounded-2xl border border-brand-border bg-white p-5">
            <div className="flex items-center justify-between text-xs font-medium text-brand-ink-muted">
              <span>Sessions</span>
              <Globe className="h-4 w-4 text-brand-accent-ink" />
            </div>
            <p className="mt-2 font-serif text-2xl font-bold tabular-nums text-brand-ink">
              {loading ? "—" : (ga4?.summary.sessions ?? 0).toLocaleString()}
            </p>
          </div>

          <div className="rounded-2xl border border-brand-border bg-white p-5">
            <div className="flex items-center justify-between text-xs font-medium text-brand-ink-muted">
              <span>Page Views</span>
              <BarChart3 className="h-4 w-4 text-brand-primary" />
            </div>
            <p className="mt-2 font-serif text-2xl font-bold tabular-nums text-brand-ink">
              {loading
                ? "—"
                : (ga4?.summary.screenPageViews ?? 0).toLocaleString()}
            </p>
          </div>

          <div className="rounded-2xl border border-brand-border bg-white p-5">
            <div className="flex items-center justify-between text-xs font-medium text-brand-ink-muted">
              <span>Avg Session Time</span>
              <TrendingUp className="h-4 w-4 text-brand-whatsapp" />
            </div>
            <p className="mt-2 font-serif text-2xl font-bold tabular-nums text-brand-ink">
              {loading
                ? "—"
                : formatDuration(ga4?.summary.avgSessionDurationSeconds ?? 0)}
            </p>
          </div>
        </div>

        {/* Cities & Countries Side by Side */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Top Cities */}
          <div className="rounded-2xl border border-brand-border bg-white p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-brand-accent-ink" />
              <h3 className="font-serif text-lg font-bold text-brand-ink">
                Top Cities (GA4)
              </h3>
            </div>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead className="border-b border-brand-border text-brand-ink-muted">
                  <tr>
                    <th className="py-2 pr-3 font-semibold">City</th>
                    <th className="px-2 py-2 font-semibold">Country</th>
                    <th className="px-2 py-2 text-right font-semibold">
                      Users
                    </th>
                    <th className="pl-2 py-2 text-right font-semibold">
                      Sessions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {(ga4?.cities || []).length === 0 ? (
                    <tr>
                      <td
                        colSpan={4}
                        className="py-6 text-center text-xs text-brand-ink-muted"
                      >
                        {ga4?.configured
                          ? "No city data for this period."
                          : "Connect GA4 to view city-level visitor traffic."}
                      </td>
                    </tr>
                  ) : (
                    (ga4?.cities || []).map((c) => (
                      <tr key={`${c.city}-${c.country}`}>
                        <td className="py-2 pr-3 font-medium text-brand-ink">
                          {c.city}
                        </td>
                        <td className="px-2 py-2 text-brand-ink-secondary">
                          {c.country}
                        </td>
                        <td className="px-2 py-2 text-right tabular-nums">
                          {c.activeUsers.toLocaleString()}
                        </td>
                        <td className="pl-2 py-2 text-right tabular-nums">
                          {c.sessions.toLocaleString()}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Top Countries */}
          <div className="rounded-2xl border border-brand-border bg-white p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <Globe className="h-4 w-4 text-brand-primary" />
              <h3 className="font-serif text-lg font-bold text-brand-ink">
                Top Countries (GA4)
              </h3>
            </div>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead className="border-b border-brand-border text-brand-ink-muted">
                  <tr>
                    <th className="py-2 pr-3 font-semibold">Country</th>
                    <th className="px-2 py-2 text-right font-semibold">
                      Users
                    </th>
                    <th className="px-2 py-2 text-right font-semibold">
                      Sessions
                    </th>
                    <th className="pl-2 py-2 text-right font-semibold">
                      Views
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {(ga4?.countries || []).length === 0 ? (
                    <tr>
                      <td
                        colSpan={4}
                        className="py-6 text-center text-xs text-brand-ink-muted"
                      >
                        {ga4?.configured
                          ? "No country data for this period."
                          : "Connect GA4 to view country-level visitor traffic."}
                      </td>
                    </tr>
                  ) : (
                    (ga4?.countries || []).map((c) => (
                      <tr key={c.country}>
                        <td className="py-2 pr-3 font-medium text-brand-ink">
                          {c.country}
                        </td>
                        <td className="px-2 py-2 text-right tabular-nums">
                          {c.activeUsers.toLocaleString()}
                        </td>
                        <td className="px-2 py-2 text-right tabular-nums">
                          {c.sessions.toLocaleString()}
                        </td>
                        <td className="pl-2 py-2 text-right tabular-nums">
                          {c.screenPageViews.toLocaleString()}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Acquisition Channels & Top Landing Pages */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="rounded-2xl border border-brand-border bg-white p-5 sm:p-6 lg:col-span-5">
            <h3 className="font-serif text-lg font-bold text-brand-ink">
              Traffic Channels
            </h3>
            <div className="mt-4 space-y-2.5">
              {(ga4?.channels || []).length === 0 ? (
                <p className="text-xs text-brand-ink-muted">
                  No acquisition channel data yet.
                </p>
              ) : (
                (ga4?.channels || []).map((ch) => (
                  <div
                    key={ch.channel}
                    className="flex items-center justify-between rounded-xl border border-brand-border bg-brand-bg px-3.5 py-2.5 text-xs"
                  >
                    <span className="font-semibold text-brand-ink">
                      {ch.channel}
                    </span>
                    <span className="tabular-nums text-brand-ink-secondary">
                      {ch.sessions.toLocaleString()} sessions ·{" "}
                      {ch.activeUsers.toLocaleString()} users
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-brand-border bg-white p-5 sm:p-6 lg:col-span-7">
            <h3 className="font-serif text-lg font-bold text-brand-ink">
              Top Landing Pages (GA4)
            </h3>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead className="border-b border-brand-border text-brand-ink-muted">
                  <tr>
                    <th className="py-2 pr-3 font-semibold">Landing Path</th>
                    <th className="px-2 py-2 text-right font-semibold">
                      Sessions
                    </th>
                    <th className="pl-2 py-2 text-right font-semibold">
                      Views
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {(ga4?.landingPages || []).length === 0 ? (
                    <tr>
                      <td
                        colSpan={3}
                        className="py-6 text-center text-xs text-brand-ink-muted"
                      >
                        No landing page data yet.
                      </td>
                    </tr>
                  ) : (
                    (ga4?.landingPages || []).map((lp) => (
                      <tr key={lp.path}>
                        <td className="max-w-xs truncate py-2 pr-3 font-mono text-xs text-brand-primary">
                          {lp.path}
                        </td>
                        <td className="px-2 py-2 text-right tabular-nums">
                          {lp.sessions.toLocaleString()}
                        </td>
                        <td className="pl-2 py-2 text-right tabular-nums">
                          {lp.screenPageViews.toLocaleString()}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
