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
  summary: {
    totalCalls: number;
    totalWhatsapp: number;
    totalContacts: number;
    totalVisitors: number;
    uniqueVisitors: number;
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
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Visitor &amp; Lead Analytics
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Traffic breakdown, top pages, city demand, and Call vs. WhatsApp
            conversion.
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
                onClick={fetchAnalytics}
                className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800"
              >
                <Calendar className="h-3.5 w-3.5" />
                Apply
              </button>
            </div>
          ) : null}
        </div>
      </div>

      {/* Summary Strip */}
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
          <p className="mt-1 text-xs text-slate-500">Distinct visitor sessions</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Total Page Views
            </span>
            <Globe className="h-4 w-4 text-slate-400" />
          </div>
          <p className="mt-3 text-2xl font-semibold tabular-nums text-slate-900">
            {loading ? "—" : data?.summary.totalVisitors.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            <Link href="/admin/settings" className="text-emerald-700 hover:underline">
              Configure GA4
            </Link>{" "}
            for deeper attribution
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Call Share
            </span>
            <PhoneCall className="h-4 w-4 text-slate-400" />
          </div>
          <p className="mt-3 text-2xl font-semibold tabular-nums text-slate-900">
            {loading ? "—" : `${callShare}%`}
          </p>
          <p className="mt-1 text-xs tabular-nums text-slate-500">
            {data?.summary.totalCalls ?? 0} phone calls
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
              WhatsApp Share
            </span>
            <MessageCircle className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="mt-3 text-2xl font-semibold tabular-nums text-emerald-700">
            {loading ? "—" : `${waShare}%`}
          </p>
          <p className="mt-1 text-xs tabular-nums text-slate-500">
            {data?.summary.totalWhatsapp ?? 0} WhatsApp clicks
          </p>
        </div>
      </div>

      {/* City Demand & Top Pages */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Leads by City
              </h2>
              <p className="text-xs text-slate-500">
                Cities generating the most Call &amp; WhatsApp inquiries
              </p>
            </div>
            <MapPin className="h-4 w-4 text-slate-400" />
          </div>

          <div className="divide-y divide-slate-200">
            {data && data.cityBreakdown.length > 0 ? (
              data.cityBreakdown.map((row) => (
                <div
                  key={row.city}
                  className="flex items-center justify-between px-5 py-3.5 text-sm"
                >
                  <span className="font-medium text-slate-900">{row.city}</span>
                  <div className="flex items-center gap-4 text-xs tabular-nums text-slate-600">
                    <span>{row.calls} calls</span>
                    <span>{row.whatsapp} WhatsApp</span>
                    <span className="font-semibold text-emerald-700">
                      {row.total} total
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <p className="px-5 py-8 text-center text-sm text-slate-500">
                {loading
                  ? "Loading city breakdown..."
                  : "No city lead data recorded yet."}
              </p>
            )}
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white">
          <div className="border-b border-slate-200 px-5 py-4">
            <h2 className="text-base font-semibold text-slate-900">
              Top Visited Pages
            </h2>
            <p className="text-xs text-slate-500">
              Most viewed public routes in the selected period
            </p>
          </div>

          <div className="divide-y divide-slate-200">
            {data && data.topPages.length > 0 ? (
              data.topPages.map((p) => (
                <div
                  key={p.path}
                  className="flex items-center justify-between px-5 py-3.5 text-sm"
                >
                  <span className="truncate font-mono text-xs text-slate-700">
                    {p.path}
                  </span>
                  <span className="ml-4 shrink-0 font-semibold tabular-nums text-slate-900">
                    {p.views.toLocaleString()} views
                  </span>
                </div>
              ))
            ) : (
              <p className="px-5 py-8 text-center text-sm text-slate-500">
                {loading ? "Loading page views..." : "No page views recorded yet."}
              </p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
