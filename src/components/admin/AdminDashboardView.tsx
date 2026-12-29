"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Calendar,
  CheckCircle2,
  Eye,
  MessageCircle,
  PhoneCall,
  Users,
} from "lucide-react";
import { SERVICE_TYPE_META, type ServiceTypeKey } from "@/lib/nikah-khwan";

interface StatsResponse {
  settings?: {
    showCallStatsInAdmin: boolean;
  };
  summary: {
    totalNikahKhwans: number;
    activeNikahKhwans: number;
    verifiedNikahKhwans: number;
    totalCalls: number;
    totalWhatsapp: number;
    totalContacts: number;
    totalVisitors: number;
    uniqueVisitors: number;
    visitorsSource?: "ga4" | "db";
  };
  dailySeries: Array<{ date: string; calls: number; whatsapp: number }>;
  servicesBreakdown: Array<{ serviceType: ServiceTypeKey; count: number }>;
  leaderboard: Array<{
    id: number;
    name: string;
    city: string;
    area: string;
    avatarUrl: string | null;
    isVerified: boolean;
    calls: number;
    whatsapp: number;
    totalContacts: number;
  }>;
  recentContacts: Array<{
    id: number;
    channel: "CALL" | "WHATSAPP";
    serviceType: ServiceTypeKey | null;
    city: string | null;
    createdAt: string;
    nikahKhwan: {
      id: number;
      name: string;
      city: string;
      area: string;
    };
  }>;
}

export function AdminDashboardView() {
  const [period, setPeriod] = useState("30d");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [data, setData] = useState<StatsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

  const fetchStats = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(buildUrl());
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to load stats");
      setData(json);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load dashboard stats."
      );
    } finally {
      setLoading(false);
    }
  }, [buildUrl]);

  useEffect(() => {
    if (period === "custom") return;
    let active = true;
    fetch(buildUrl())
      .then(async (res) => {
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || "Failed to load stats");
        return json as StatsResponse;
      })
      .then((json) => {
        if (!active) return;
        setData(json);
        setError("");
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setError(
          err instanceof Error ? err.message : "Failed to load dashboard stats."
        );
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [period, buildUrl]);

  const showCalls = Boolean(data?.settings?.showCallStatsInAdmin);
  const maxDaily = Math.max(
    1,
    ...(data?.dailySeries.map((d) =>
      showCalls ? d.calls + d.whatsapp : d.whatsapp
    ) || [1])
  );

  return (
    <div className="space-y-6">
      {/* Header & Period Filter */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-brand-ink">
            Platform Overview
          </h1>
          <p className="mt-1 text-sm text-brand-ink-secondary">
            Monitor visitor traffic, tracked Call &amp; WhatsApp leads, and Nikah
            Khawan performance.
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
                onClick={fetchStats}
                className="inline-flex items-center gap-1 rounded-lg bg-brand-primary px-3 py-1.5 text-xs font-medium text-white hover:bg-brand-primary-hover"
              >
                <Calendar className="h-3.5 w-3.5" />
                Apply
              </button>
            </div>
          ) : null}
        </div>
      </div>

      {error ? (
        <div
          role="alert"
          className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800"
        >
          {error}
        </div>
      ) : null}

      {/* KPI Strip */}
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
            {loading
              ? "Loading..."
              : `${data?.summary.totalVisitors.toLocaleString() ?? 0} page views · ${
                  data?.summary.visitorsSource === "ga4"
                    ? "GA4 (bots filtered)"
                    : "Bot-filtered"
                }`}
          </p>
        </div>

        {showCalls ? (
          <div className="rounded-xl border border-brand-border bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wider text-brand-ink-secondary">
                Call Button Clicks
              </span>
              <PhoneCall className="h-4 w-4 text-brand-primary" />
            </div>
            <p className="mt-3 text-2xl font-semibold tabular-nums text-brand-ink">
              {loading ? "—" : data?.summary.totalCalls.toLocaleString()}
            </p>
            <p className="mt-1 text-xs text-brand-ink-secondary">
              Tracked direct phone inquiries
            </p>
          </div>
        ) : null}

        <div className="rounded-xl border border-brand-border bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-brand-ink-secondary">
              WhatsApp Clicks
            </span>
            <MessageCircle className="h-4 w-4 text-brand-primary" />
          </div>
          <p className="mt-3 text-2xl font-semibold tabular-nums text-brand-ink">
            {loading ? "—" : data?.summary.totalWhatsapp.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-brand-ink-secondary">
            Tracked WhatsApp leads
          </p>
        </div>

        <div className="rounded-xl border border-brand-border bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-brand-ink-secondary">
              Nikah Khawans
            </span>
            <Users className="h-4 w-4 text-brand-ink-muted" />
          </div>
          <p className="mt-3 text-2xl font-semibold tabular-nums text-brand-ink">
            {loading ? "—" : data?.summary.activeNikahKhwans.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-brand-ink-secondary">
            {loading
              ? "Loading..."
              : `${data?.summary.verifiedNikahKhwans ?? 0} verified · ${
                  data?.summary.totalNikahKhwans ?? 0
                } total`}
          </p>
        </div>
      </div>

      {/* Chart + Services Breakdown */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <section className="rounded-xl border border-brand-border bg-white p-5 lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-brand-ink">
                Daily Contact Leads
              </h2>
              <p className="text-xs text-brand-ink-secondary">
                {showCalls
                  ? "Combined Call and WhatsApp button clicks"
                  : "WhatsApp button clicks"}
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs text-brand-ink-secondary">
              {showCalls ? (
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-xs bg-brand-primary" />
                  Calls
                </span>
              ) : null}
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs bg-brand-accent" />
                WhatsApp
              </span>
            </div>
          </div>

          {loading ? (
            <div className="mt-6 h-48 animate-pulse rounded-lg bg-brand-surface-warm" />
          ) : data &&
            data.dailySeries.length > 0 &&
            (showCalls
              ? data.summary.totalContacts > 0
              : data.summary.totalWhatsapp > 0) ? (
            <div className="mt-6 flex h-48 items-end gap-2 overflow-x-auto pb-2">
              {data.dailySeries.map((day) => {
                const total = showCalls
                  ? day.calls + day.whatsapp
                  : day.whatsapp;
                const callPct = showCalls
                  ? Math.round((day.calls / maxDaily) * 100)
                  : 0;
                const waPct = Math.round((day.whatsapp / maxDaily) * 100);
                return (
                  <div
                    key={day.date}
                    className="flex min-w-[28px] flex-1 flex-col items-center gap-1.5"
                    title={
                      showCalls
                        ? `${day.date}: ${day.calls} calls, ${day.whatsapp} WhatsApp`
                        : `${day.date}: ${day.whatsapp} WhatsApp`
                    }
                  >
                    <span className="text-[10px] font-medium tabular-nums text-brand-ink-secondary">
                      {total}
                    </span>
                    <div className="flex h-36 w-full max-w-[32px] flex-col justify-end overflow-hidden rounded-t-md bg-brand-surface-warm">
                      <div
                        style={{ height: `${waPct}%` }}
                        className="w-full bg-brand-accent transition-all"
                      />
                      {showCalls ? (
                        <div
                          style={{ height: `${callPct}%` }}
                          className="w-full bg-brand-primary transition-all"
                        />
                      ) : null}
                    </div>
                    <span className="text-[10px] tabular-nums text-brand-ink-muted">
                      {day.date.slice(5)}
                    </span>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="mt-6 flex h-48 items-center justify-center rounded-lg border border-dashed border-brand-border text-sm text-brand-ink-secondary">
              No contact clicks recorded in this period yet.
            </div>
          )}
        </section>

        <section className="rounded-xl border border-brand-border bg-white p-5">
          <h2 className="text-base font-semibold text-brand-ink">
            Services Coverage
          </h2>
          <p className="text-xs text-brand-ink-secondary">
            Nikah Khawans listed per service category
          </p>

          <div className="mt-5 space-y-4">
            {(Object.keys(SERVICE_TYPE_META) as ServiceTypeKey[]).map(
              (key) => {
                const meta = SERVICE_TYPE_META[key];
                const found = data?.servicesBreakdown.find(
                  (s) => s.serviceType === key
                );
                const count = found?.count ?? 0;
                const total = Math.max(1, data?.summary.totalNikahKhwans || 1);
                const pct = Math.min(100, Math.round((count / total) * 100));

                return (
                  <div key={key}>
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-brand-ink">
                        {meta.label}
                      </span>
                      <span className="font-semibold tabular-nums text-brand-ink">
                        {count}
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-brand-surface-warm">
                      <div
                        style={{ width: `${pct}%` }}
                        className="h-full rounded-full bg-brand-accent"
                      />
                    </div>
                  </div>
                );
              }
            )}
          </div>
        </section>
      </div>

      {/* Leaderboard & Recent Activity */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <section className="rounded-xl border border-brand-border bg-white xl:col-span-2">
          <div className="flex items-center justify-between border-b border-brand-border px-5 py-4">
            <div>
              <h2 className="text-base font-semibold text-brand-ink">
                Top Nikah Khawans (Billable Leads)
              </h2>
              <p className="text-xs text-brand-ink-secondary">
                Call &amp; WhatsApp clicks per officiant for the selected period
              </p>
            </div>
            <Link
              href="/admin/nikah-khwans"
              className="text-xs font-semibold text-brand-accent-ink hover:underline"
            >
              View All
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-brand-border bg-brand-surface-subtle text-xs uppercase text-brand-ink-secondary">
                <tr>
                  <th className="px-5 py-3 font-medium">Nikah Khawan</th>
                  <th className="px-5 py-3 font-medium">Location</th>
                  {showCalls ? (
                    <th className="px-5 py-3 text-right font-medium">Calls</th>
                  ) : null}
                  <th className="px-5 py-3 text-right font-medium">WhatsApp</th>
                  <th className="px-5 py-3 text-right font-medium">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border">
                {data && data.leaderboard.length > 0 ? (
                  data.leaderboard.map((row) => (
                    <tr key={row.id} className="hover:bg-brand-surface-subtle">
                      <td className="px-5 py-3.5">
                        <Link
                          href={`/admin/nikah-khwans/${row.id}`}
                          className="flex items-center gap-2 font-medium text-brand-ink hover:text-brand-accent-ink"
                        >
                          <span>{row.name}</span>
                          {row.isVerified ? (
                            <CheckCircle2 className="h-3.5 w-3.5 text-brand-primary" />
                          ) : null}
                        </Link>
                      </td>
                      <td className="px-5 py-3.5 text-brand-ink-secondary">
                        {row.area}, {row.city}
                      </td>
                      {showCalls ? (
                        <td className="px-5 py-3.5 text-right tabular-nums text-brand-ink">
                          {row.calls}
                        </td>
                      ) : null}
                      <td className="px-5 py-3.5 text-right tabular-nums text-brand-ink">
                        {row.whatsapp}
                      </td>
                      <td className="px-5 py-3.5 text-right font-semibold tabular-nums text-brand-accent-ink">
                        {showCalls ? row.totalContacts : row.whatsapp}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={showCalls ? 5 : 4}
                      className="px-5 py-8 text-center text-sm text-brand-ink-secondary"
                    >
                      {loading
                        ? "Loading leaderboard..."
                        : "No Nikah Khawans added yet. Add your first Nikah Khawan to start tracking leads."}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section className="rounded-xl border border-brand-border bg-white">
          <div className="border-b border-brand-border px-5 py-4">
            <h2 className="text-base font-semibold text-brand-ink">
              Recent Inquiries
            </h2>
            <p className="text-xs text-brand-ink-secondary">
              {showCalls
                ? "Latest tracked Call & WhatsApp actions"
                : "Latest tracked WhatsApp actions"}
            </p>
          </div>
          <div className="divide-y divide-brand-border">
            {data &&
            data.recentContacts.filter(
              (ev) => showCalls || ev.channel === "WHATSAPP"
            ).length > 0 ? (
              data.recentContacts
                .filter((ev) => showCalls || ev.channel === "WHATSAPP")
                .map((ev) => (
                <div
                  key={ev.id}
                  className="flex items-center justify-between gap-3 px-5 py-3.5 text-sm"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                        ev.channel === "WHATSAPP"
                          ? "bg-brand-primary-soft text-brand-primary"
                          : "bg-brand-surface-warm text-brand-ink"
                      }`}
                    >
                      {ev.channel === "WHATSAPP" ? (
                        <MessageCircle className="h-4 w-4" />
                      ) : (
                        <PhoneCall className="h-4 w-4" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <Link
                        href={`/admin/nikah-khwans/${ev.nikahKhwan.id}`}
                        className="block truncate font-medium text-brand-ink hover:text-brand-accent-ink"
                      >
                        {ev.nikahKhwan.name}
                      </Link>
                      <span className="block truncate text-xs text-brand-ink-secondary">
                        {ev.channel === "WHATSAPP" ? "WhatsApp" : "Phone Call"}{" "}
                        · {ev.nikahKhwan.city}
                      </span>
                    </div>
                  </div>
                  <span className="shrink-0 text-xs tabular-nums text-brand-ink-muted">
                    {new Date(ev.createdAt).toLocaleDateString()}
                  </span>
                </div>
              ))
            ) : (
              <p className="px-5 py-8 text-center text-sm text-brand-ink-secondary">
                No recent contact clicks yet.
              </p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
