"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Calendar,
  Eye,
  Globe,
  MapPin,
  MessageCircle,
  PhoneCall,
} from "lucide-react";

interface AnalyticsResponse {
  settings?: {
    showCallStatsInAdmin: boolean;
  };
  summary: {
    totalCalls: number;
    totalWhatsapp: number;
    totalContacts: number;
    totalVisitors: number;
    uniqueVisitors: number;
    visitorsSource?: "ga4" | "db";
  };
  cityBreakdown: Array<{
    city: string;
    calls: number;
    whatsapp: number;
    total: number;
  }>;
  topPages: Array<{ path: string; views: number }>;
}

export function AdminAnalyticsView() {
  const [period, setPeriod] = useState("30d");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [data, setData] = useState<AnalyticsResponse | null>(null);
  const [loading, setLoading] = useState(true);

  const buildUrl = useCallback(() => {
    const params = new URLSearchParams();
    if (period === "custom" && (fromDate || toDate)) {
      if (fromDate) params.set("from", fromDate);
      if (toDate) params.set("to", toDate);
    } else {
      params.set("period", period);
    }
    return `/api/admin/stats?${params.toString()}`;
  }, [period, fromDate, toDate]);

  const fetchAnalytics = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(buildUrl());
      const json = await res.json();
      if (res.ok) setData(json);
    } finally {
      setLoading(false);
    }
  }, [buildUrl]);

  useEffect(() => {
    if (period === "custom") return;
    let active = true;
    fetch(buildUrl())
      .then((res) => res.json().then((json) => ({ ok: res.ok, json })))
      .then(({ ok, json }) => {
        if (!active) return;
        if (ok) setData(json);
        setLoading(false);
      })
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [period, buildUrl]);

  const showCalls = Boolean(data?.settings?.showCallStatsInAdmin);
  const totalContacts = data?.summary.totalContacts || 0;
  const callShare =
    totalContacts > 0
      ? Math.round(((data?.summary.totalCalls || 0) / totalContacts) * 100)
      : 0;
  const waShare = totalContacts > 0 ? 100 - callShare : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-brand-ink">
            Visitor &amp; Lead Analytics
          </h1>
          <p className="mt-1 text-sm text-brand-ink-secondary">
            Traffic breakdown, top pages, city demand, and Call vs. WhatsApp
            conversion.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center rounded-lg border border-brand-border bg-white p-1">
            {[
              { id: "today", label: "Today" },
              { id: "yesterday", label: "Yesterday" },
              { id: "7d", label: "7D" },
              { id: "30d", label: "30D" },
              { id: "90d", label: "90D" },
              { id: "all", label: "All Time" },
              { id: "custom", label: "Custom" },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  if (opt.id !== "custom") setLoading(true);
                  setPeriod(opt.id);
                }}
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

          {period === "custom" ? (
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                className="rounded-lg border border-brand-border-strong bg-white px-2.5 py-1.5 text-xs"
              />
              <span className="text-xs text-brand-ink-muted">to</span>
              <input
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                className="rounded-lg border border-brand-border-strong bg-white px-2.5 py-1.5 text-xs"
              />
              <button
                type="button"
                onClick={fetchAnalytics}
                className="inline-flex items-center gap-1 rounded-lg bg-brand-primary px-3 py-1.5 text-xs font-medium text-white hover:bg-brand-primary-hover"
              >
                <Calendar className="h-3.5 w-3.5" />
                Apply
              </button>
            </div>
          ) : null}
        </div>
      </div>

      {/* Summary Strip */}
      <div
        className={`grid grid-cols-1 gap-4 sm:grid-cols-2 ${
          showCalls ? "xl:grid-cols-4" : "xl:grid-cols-3"
        }`}
      >
        <div className="rounded-xl border border-brand-border bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-brand-ink-secondary">
              Unique Visitors
            </span>
            <Eye className="h-4 w-4 text-brand-ink-muted" />
          </div>
          <p className="mt-3 text-2xl font-semibold tabular-nums text-brand-ink">
            {loading ? "—" : data?.summary.uniqueVisitors.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-brand-ink-secondary">
            {data?.summary.visitorsSource === "ga4"
              ? "Live GA4 users (bots filtered)"
              : "Distinct visitor sessions (bots filtered)"}
          </p>
        </div>

        <div className="rounded-xl border border-brand-border bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-brand-ink-secondary">
              Total Page Views
            </span>
            <Globe className="h-4 w-4 text-brand-ink-muted" />
          </div>
          <p className="mt-3 text-2xl font-semibold tabular-nums text-brand-ink">
            {loading ? "—" : data?.summary.totalVisitors.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-brand-ink-secondary">
            <Link href="/admin/seo-insights" className="text-brand-accent-ink hover:underline">
              View Search Console &amp; GA4
            </Link>
          </p>
        </div>

        {showCalls ? (
          <div className="rounded-xl border border-brand-border bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wider text-brand-ink-secondary">
                Call Share
              </span>
              <PhoneCall className="h-4 w-4 text-brand-ink-muted" />
            </div>
            <p className="mt-3 text-2xl font-semibold tabular-nums text-brand-ink">
              {loading ? "—" : `${callShare}%`}
            </p>
            <p className="mt-1 text-xs tabular-nums text-brand-ink-secondary">
              {data?.summary.totalCalls ?? 0} phone calls
            </p>
          </div>
        ) : null}

        <div className="rounded-xl border border-brand-border bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-brand-ink-secondary">
              WhatsApp Share
            </span>
            <MessageCircle className="h-4 w-4 text-brand-primary" />
          </div>
          <p className="mt-3 text-2xl font-semibold tabular-nums text-brand-accent-ink">
            {loading ? "—" : `${waShare}%`}
          </p>
          <p className="mt-1 text-xs tabular-nums text-brand-ink-secondary">
            {data?.summary.totalWhatsapp ?? 0} WhatsApp clicks
          </p>
        </div>
      </div>

      {/* City Demand & Top Pages */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-brand-border bg-white">
          <div className="flex items-center justify-between border-b border-brand-border px-5 py-4">
            <div>
              <h2 className="text-base font-semibold text-brand-ink">
                Leads by City
              </h2>
              <p className="text-xs text-brand-ink-secondary">
                Cities generating the most Call &amp; WhatsApp inquiries
              </p>
            </div>
            <MapPin className="h-4 w-4 text-brand-ink-muted" />
          </div>

          <div className="divide-y divide-brand-border">
            {data && data.cityBreakdown.length > 0 ? (
              data.cityBreakdown.map((row) => (
                <div
                  key={row.city}
                  className="flex items-center justify-between px-5 py-3.5 text-sm"
                >
                  <span className="font-medium text-brand-ink">{row.city}</span>
                  <div className="flex items-center gap-4 text-xs tabular-nums text-brand-ink-secondary">
                    {showCalls ? <span>{row.calls} calls</span> : null}
                    <span>{row.whatsapp} WhatsApp</span>
                    <span className="font-semibold text-brand-accent-ink">
                      {showCalls ? row.total : row.whatsapp} total
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <p className="px-5 py-8 text-center text-sm text-brand-ink-secondary">
                {loading
                  ? "Loading city breakdown..."
                  : "No city lead data recorded yet."}
              </p>
            )}
          </div>
        </section>

        <section className="rounded-xl border border-brand-border bg-white">
          <div className="border-b border-brand-border px-5 py-4">
            <h2 className="text-base font-semibold text-brand-ink">
              Top Visited Pages
            </h2>
            <p className="text-xs text-brand-ink-secondary">
              Most viewed public routes in the selected period
            </p>
          </div>

          <div className="divide-y divide-brand-border">
            {data && data.topPages.length > 0 ? (
              data.topPages.map((p) => (
                <div
                  key={p.path}
                  className="flex items-center justify-between px-5 py-3.5 text-sm"
                >
                  <span className="truncate font-mono text-xs text-brand-ink">
                    {p.path}
                  </span>
                  <span className="ml-4 shrink-0 font-semibold tabular-nums text-brand-ink">
                    {p.views.toLocaleString()} views
                  </span>
                </div>
              ))
            ) : (
              <p className="px-5 py-8 text-center text-sm text-brand-ink-secondary">
                {loading ? "Loading page views..." : "No page views recorded yet."}
              </p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
