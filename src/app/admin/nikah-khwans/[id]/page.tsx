"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  Eye,
  MessageCircle,
  PhoneCall,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  NikahKhwanForm,
  type NikahKhwanFormInitial,
} from "@/components/admin/NikahKhwanForm";

interface DetailStats {
  period: {
    calls: number;
    whatsapp: number;
    totalContacts: number;
    profileViews: number;
  };
  allTime: {
    calls: number;
    whatsapp: number;
    totalContacts: number;
  };
  recentEvents: Array<{
    id: number;
    channel: "CALL" | "WHATSAPP";
    serviceType: string | null;
    createdAt: string;
  }>;
}

function NikahKhwanDetailContent() {
  const params = useParams<{ id: string }>();
  const id = params?.id;

  const [item, setItem] = useState<NikahKhwanFormInitial | null>(null);
  const [stats, setStats] = useState<DetailStats | null>(null);
  const [period, setPeriod] = useState("30d");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"stats" | "edit">("stats");

  const buildDetailUrl = useCallback(() => {
    const qs = new URLSearchParams();
    if (period === "custom" && (fromDate || toDate)) {
      if (fromDate) qs.set("from", fromDate);
      if (toDate) qs.set("to", toDate);
    } else {
      qs.set("period", period);
    }
    return `/api/admin/nikah-khwans/${id}?${qs.toString()}`;
  }, [id, period, fromDate, toDate]);

  const loadDetail = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    try {
      const res = await fetch(buildDetailUrl());
      const json = await res.json();
      if (res.ok) {
        setItem(json.item);
        setStats(json.stats);
      }
    } finally {
      setLoading(false);
    }
  }, [id, buildDetailUrl]);

  useEffect(() => {
    if (!id || period === "custom") return;
    let active = true;
    fetch(buildDetailUrl())
      .then((res) => res.json().then((json) => ({ ok: res.ok, json })))
      .then(({ ok, json }) => {
        if (!active) return;
        if (ok) {
          setItem(json.item);
          setStats(json.stats);
        }
        setLoading(false);
      })
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id, period, buildDetailUrl]);

  return (
    <AdminShell>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link
              href="/admin/nikah-khwans"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-800"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Nikah Khwans
            </Link>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
              {item ? item.name : "Nikah Khwan Details"}
            </h1>
            {item ? (
              <p className="text-sm text-slate-500">
                {item.area}, {item.city} · {item.experienceYears} years experience
              </p>
            ) : null}
          </div>

          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1">
            <button
              type="button"
              onClick={() => setActiveTab("stats")}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                activeTab === "stats"
                  ? "bg-emerald-600 text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              Stats &amp; Billing
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("edit")}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                activeTab === "edit"
                  ? "bg-emerald-600 text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              Edit Profile &amp; Docs
            </button>
          </div>
        </div>

        {loading && !item ? (
          <div className="h-48 animate-pulse rounded-xl border border-slate-200 bg-white" />
        ) : !item ? (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
            Nikah Khwan not found.
          </div>
        ) : activeTab === "edit" ? (
          <NikahKhwanForm mode="edit" initial={item} />
        ) : (
          <div className="space-y-6">
            {/* Period Filter */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4">
              <span className="text-sm font-medium text-slate-700">
                Reporting Period
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 p-1">
                  {[
                    { id: "7d", label: "7D" },
                    { id: "30d", label: "Last 30 Days" },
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
                          : "text-slate-600 hover:bg-white"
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
                      className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                    />
                    <span className="text-xs text-slate-400">to</span>
                    <input
                      type="date"
                      value={toDate}
                      onChange={(e) => setToDate(e.target.value)}
                      className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                    />
                    <button
                      type="button"
                      onClick={loadDetail}
                      className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800"
                    >
                      <Calendar className="h-3.5 w-3.5" />
                      Apply
                    </button>
                  </div>
                ) : null}
              </div>
            </div>

            {/* KPIs */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
                    Period Calls
                  </span>
                  <PhoneCall className="h-4 w-4 text-slate-400" />
                </div>
                <p className="mt-3 text-2xl font-semibold tabular-nums text-slate-900">
                  {stats?.period.calls ?? 0}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  All-time: {stats?.allTime.calls ?? 0}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
                    Period WhatsApp
                  </span>
                  <MessageCircle className="h-4 w-4 text-emerald-600" />
                </div>
                <p className="mt-3 text-2xl font-semibold tabular-nums text-slate-900">
                  {stats?.period.whatsapp ?? 0}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  All-time: {stats?.allTime.whatsapp ?? 0}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
                  Total Billable Leads
                </span>
                <p className="mt-3 text-2xl font-semibold tabular-nums text-emerald-700">
                  {stats?.period.totalContacts ?? 0}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  All-time: {stats?.allTime.totalContacts ?? 0}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
                    Profile Views
                  </span>
                  <Eye className="h-4 w-4 text-slate-400" />
                </div>
                <p className="mt-3 text-2xl font-semibold tabular-nums text-slate-900">
                  {stats?.period.profileViews ?? 0}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Tracked visits in period
                </p>
              </div>
            </div>

            {/* Event Log */}
            <section className="rounded-xl border border-slate-200 bg-white">
              <div className="border-b border-slate-200 px-5 py-4">
                <h2 className="text-base font-semibold text-slate-900">
                  Recent Contact Events
                </h2>
              </div>
              <div className="divide-y divide-slate-200">
                {stats && stats.recentEvents.length > 0 ? (
                  stats.recentEvents.map((ev) => (
                    <div
                      key={ev.id}
                      className="flex items-center justify-between px-5 py-3 text-sm"
                    >
                      <span className="font-medium text-slate-800">
                        {ev.channel === "WHATSAPP"
                          ? "WhatsApp Button Click"
                          : "Call Button Click"}
                        {ev.serviceType ? ` (${ev.serviceType})` : ""}
                      </span>
                      <span className="text-xs tabular-nums text-slate-500">
                        {new Date(ev.createdAt).toLocaleString()}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="px-5 py-8 text-center text-sm text-slate-500">
                    No contact events recorded in this period.
                  </p>
                )}
              </div>
            </section>
          </div>
        )}
      </div>
    </AdminShell>
  );
}

export default function NikahKhwanDetailPage() {
  return (
    <Suspense
      fallback={<div className="min-h-screen bg-slate-50" aria-busy="true" />}
    >
      <NikahKhwanDetailContent />
    </Suspense>
  );
}
