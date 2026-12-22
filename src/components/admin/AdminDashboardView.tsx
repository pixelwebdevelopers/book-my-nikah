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
  summary: {
    totalNikahKhwans: number;
    activeNikahKhwans: number;
    verifiedNikahKhwans: number;
    totalCalls: number;
    totalWhatsapp: number;
    totalContacts: number;
    totalVisitors: number;
    uniqueVisitors: number;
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

  const maxDaily = Math.max(
    1,
    ...(data?.dailySeries.map((d) => d.calls + d.whatsapp) || [1])
  );

  return (
    <div className="space-y-6">
      {/* Header & Period Filter */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Platform Overview
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Monitor visitor traffic, tracked Call &amp; WhatsApp leads, and Nikah
            Khwan performance.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white p-1">
            {[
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
                    ? "bg-emerald-600 text-white"
                    : "text-slate-600 hover:bg-slate-100"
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
                className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
              />
              <span className="text-xs text-slate-400">to</span>
              <input
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
              />
              <button
                type="button"
                onClick={fetchStats}
                className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800"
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
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Unique Visitors
            </span>
            <Eye className="h-4 w-4 text-slate-400" />
          </div>
          <p className="mt-3 text-2xl font-semibold tabular-nums text-slate-900">
            {loading ? "—" : data?.summary.uniqueVisitors.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {loading
              ? "Loading..."
              : `${data?.summary.totalVisitors.toLocaleString() ?? 0} total page views`}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Call Button Clicks
            </span>
            <PhoneCall className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="mt-3 text-2xl font-semibold tabular-nums text-slate-900">
            {loading ? "—" : data?.summary.totalCalls.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Tracked direct phone inquiries
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
              WhatsApp Clicks
            </span>
            <MessageCircle className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="mt-3 text-2xl font-semibold tabular-nums text-slate-900">
            {loading ? "—" : data?.summary.totalWhatsapp.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Tracked WhatsApp leads
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Nikah Khwans
            </span>
            <Users className="h-4 w-4 text-slate-400" />
          </div>
          <p className="mt-3 text-2xl font-semibold tabular-nums text-slate-900">
            {loading ? "—" : data?.summary.activeNikahKhwans.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-slate-500">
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
        <section className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Daily Contact Leads
              </h2>
              <p className="text-xs text-slate-500">
                Combined Call and WhatsApp button clicks
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs text-slate-600">
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs bg-slate-800" />
                Calls
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs bg-emerald-600" />
                WhatsApp
              </span>
            </div>
          </div>

          {loading ? (
            <div className="mt-6 h-48 animate-pulse rounded-lg bg-slate-100" />
          ) : data &&
            data.dailySeries.length > 0 &&
            data.summary.totalContacts > 0 ? (
            <div className="mt-6 flex h-48 items-end gap-2 overflow-x-auto pb-2">
              {data.dailySeries.map((day) => {
                const total = day.calls + day.whatsapp;
                const callPct = Math.round((day.calls / maxDaily) * 100);
                const waPct = Math.round((day.whatsapp / maxDaily) * 100);
                return (
                  <div
                    key={day.date}
                    className="flex min-w-[28px] flex-1 flex-col items-center gap-1.5"
                    title={`${day.date}: ${day.calls} calls, ${day.whatsapp} WhatsApp`}
                  >
                    <span className="text-[10px] font-medium tabular-nums text-slate-500">
                      {total}
                    </span>
                    <div className="flex h-36 w-full max-w-[32px] flex-col justify-end overflow-hidden rounded-t-md bg-slate-100">
                      <div
                        style={{ height: `${waPct}%` }}
                        className="w-full bg-emerald-600 transition-all"
                      />
                      <div
                        style={{ height: `${callPct}%` }}
                        className="w-full bg-slate-800 transition-all"
                      />
                    </div>
                    <span className="text-[10px] tabular-nums text-slate-400">
                      {day.date.slice(5)}
                    </span>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="mt-6 flex h-48 items-center justify-center rounded-lg border border-dashed border-slate-200 text-sm text-slate-500">
              No contact clicks recorded in this period yet.
            </div>
          )}
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="text-base font-semibold text-slate-900">
            Services Coverage
          </h2>
          <p className="text-xs text-slate-500">
            Nikah Khwans listed per service category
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
                      <span className="font-medium text-slate-700">
                        {meta.label}
                      </span>
                      <span className="font-semibold tabular-nums text-slate-900">
                        {count}
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100">
                      <div
                        style={{ width: `${pct}%` }}
                        className="h-full rounded-full bg-emerald-600"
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
        <section className="rounded-xl border border-slate-200 bg-white xl:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Top Nikah Khwans (Billable Leads)
              </h2>
              <p className="text-xs text-slate-500">
                Call &amp; WhatsApp clicks per officiant for the selected period
              </p>
            </div>
            <Link
              href="/admin/nikah-khwans"
              className="text-xs font-semibold text-emerald-700 hover:underline"
            >
              View All
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-medium">Nikah Khwan</th>
                  <th className="px-5 py-3 font-medium">Location</th>
                  <th className="px-5 py-3 text-right font-medium">Calls</th>
                  <th className="px-5 py-3 text-right font-medium">WhatsApp</th>
                  <th className="px-5 py-3 text-right font-medium">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {data && data.leaderboard.length > 0 ? (
                  data.leaderboard.map((row) => (
                    <tr key={row.id} className="hover:bg-slate-50">
                      <td className="px-5 py-3.5">
                        <Link
                          href={`/admin/nikah-khwans/${row.id}`}
                          className="flex items-center gap-2 font-medium text-slate-900 hover:text-emerald-700"
                        >
                          <span>{row.name}</span>
                          {row.isVerified ? (
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                          ) : null}
                        </Link>
                      </td>
                      <td className="px-5 py-3.5 text-slate-600">
                        {row.area}, {row.city}
                      </td>
                      <td className="px-5 py-3.5 text-right tabular-nums text-slate-700">
                        {row.calls}
                      </td>
                      <td className="px-5 py-3.5 text-right tabular-nums text-slate-700">
                        {row.whatsapp}
                      </td>
                      <td className="px-5 py-3.5 text-right font-semibold tabular-nums text-emerald-700">
                        {row.totalContacts}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-5 py-8 text-center text-sm text-slate-500"
                    >
                      {loading
                        ? "Loading leaderboard..."
                        : "No Nikah Khwans added yet. Add your first Nikah Khwan to start tracking leads."}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white">
          <div className="border-b border-slate-200 px-5 py-4">
            <h2 className="text-base font-semibold text-slate-900">
              Recent Inquiries
            </h2>
            <p className="text-xs text-slate-500">
              Latest tracked Call &amp; WhatsApp actions
            </p>
          </div>
          <div className="divide-y divide-slate-200">
            {data && data.recentContacts.length > 0 ? (
              data.recentContacts.map((ev) => (
                <div
                  key={ev.id}
                  className="flex items-center justify-between gap-3 px-5 py-3.5 text-sm"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                        ev.channel === "WHATSAPP"
                          ? "bg-emerald-50 text-emerald-600"
                          : "bg-slate-100 text-slate-700"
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
                        className="block truncate font-medium text-slate-900 hover:text-emerald-700"
                      >
                        {ev.nikahKhwan.name}
                      </Link>
                      <span className="block truncate text-xs text-slate-500">
                        {ev.channel === "WHATSAPP" ? "WhatsApp" : "Phone Call"}{" "}
                        · {ev.nikahKhwan.city}
                      </span>
                    </div>
                  </div>
                  <span className="shrink-0 text-xs tabular-nums text-slate-400">
                    {new Date(ev.createdAt).toLocaleDateString()}
                  </span>
                </div>
              ))
            ) : (
              <p className="px-5 py-8 text-center text-sm text-slate-500">
                No recent contact clicks yet.
              </p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
