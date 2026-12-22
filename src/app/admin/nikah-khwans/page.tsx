"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  FileText,
  MessageCircle,
  PhoneCall,
  Search,
  Trash2,
  UserPlus,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { SERVICE_TYPE_META, type ServiceTypeKey } from "@/lib/nikah-khwan";

interface NikahKhwanRow {
  id: number;
  name: string;
  avatarUrl: string | null;
  city: string;
  area: string;
  experienceYears: number;
  isVerified: boolean;
  isActive: boolean;
  services: Array<{ serviceType: ServiceTypeKey }>;
  documents: Array<{ id: number }>;
  stats: {
    calls: number;
    whatsapp: number;
    totalContacts: number;
  };
}

export default function NikahKhwansListPage() {
  const [items, setItems] = useState<NikahKhwanRow[]>([]);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [serviceFilter, setServiceFilter] = useState("");
  const [period, setPeriod] = useState("30d");
  const [loading, setLoading] = useState(true);
  const [confirmTarget, setConfirmTarget] = useState<{
    id: number;
    name: string;
  } | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  // Debounce search input by 300ms
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let active = true;
    const params = new URLSearchParams();
    if (debouncedSearch) params.set("search", debouncedSearch);
    if (serviceFilter) params.set("service", serviceFilter);
    params.set("period", period);

    fetch(`/api/admin/nikah-khwans?${params.toString()}`)
      .then((res) => res.json().then((json) => ({ ok: res.ok, json })))
      .then(({ ok, json }) => {
        if (!active) return;
        if (ok) setItems(json.items || []);
        setLoading(false);
      })
      .catch(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [debouncedSearch, serviceFilter, period]);

  async function confirmDelete() {
    if (!confirmTarget) return;
    const { id } = confirmTarget;
    setDeletingId(id);
    try {
      const res = await fetch(`/api/admin/nikah-khwans/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setItems((prev) => prev.filter((item) => item.id !== id));
        setConfirmTarget(null);
      }
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <AdminShell>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
              Nikah Khwans
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Add, edit, verify documents, or inspect Call &amp; WhatsApp stats
              per Nikah Khwan.
            </p>
          </div>
          <Link
            href="/admin/nikah-khwans/new"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            <UserPlus className="h-4 w-4" />
            <span>Add Nikah Khwan</span>
          </Link>
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, city, or area..."
              className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm focus:border-emerald-600 focus:outline-none"
            />
          </div>

          <select
            value={serviceFilter}
            onChange={(e) => {
              setLoading(true);
              setServiceFilter(e.target.value);
            }}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
          >
            <option value="">All Services</option>
            {(Object.keys(SERVICE_TYPE_META) as ServiceTypeKey[]).map((key) => (
              <option key={key} value={key}>
                {SERVICE_TYPE_META[key].label}
              </option>
            ))}
          </select>

          <select
            value={period}
            onChange={(e) => {
              setLoading(true);
              setPeriod(e.target.value);
            }}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
          >
            <option value="7d">Stats: Last 7 Days</option>
            <option value="30d">Stats: Last 30 Days</option>
            <option value="90d">Stats: Last 90 Days</option>
            <option value="all">Stats: All Time</option>
          </select>
        </div>

        {/* Table */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3.5 font-medium">Nikah Khwan</th>
                  <th className="px-5 py-3.5 font-medium">City &amp; Area</th>
                  <th className="px-5 py-3.5 font-medium">Services</th>
                  <th className="px-5 py-3.5 font-medium">Docs</th>
                  <th className="px-5 py-3.5 text-right font-medium">Calls</th>
                  <th className="px-5 py-3.5 text-right font-medium">
                    WhatsApp
                  </th>
                  <th className="px-5 py-3.5 font-medium">Status</th>
                  <th className="px-5 py-3.5 text-right font-medium">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {loading ? (
                  <tr>
                    <td
                      colSpan={8}
                      className="px-5 py-10 text-center text-sm text-slate-500"
                    >
                      Loading Nikah Khwans...
                    </td>
                  </tr>
                ) : items.length === 0 ? (
                  <tr>
                    <td
                      colSpan={8}
                      className="px-5 py-10 text-center text-sm text-slate-500"
                    >
                      No Nikah Khwans found. Click &ldquo;Add Nikah Khwan&rdquo;
                      to create your first listing.
                    </td>
                  </tr>
                ) : (
                  items.map((nk) => (
                    <tr key={nk.id} className="hover:bg-slate-50">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-slate-100">
                            {nk.avatarUrl ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={nk.avatarUrl}
                                alt={nk.name}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center text-xs font-semibold text-slate-500">
                                {nk.name.slice(0, 2).toUpperCase()}
                              </div>
                            )}
                          </div>
                          <div>
                            <Link
                              href={`/admin/nikah-khwans/${nk.id}`}
                              className="flex items-center gap-1.5 font-medium text-slate-900 hover:text-emerald-700"
                            >
                              <span>{nk.name}</span>
                              {nk.isVerified ? (
                                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                              ) : null}
                            </Link>
                            <span className="text-xs text-slate-500">
                              {nk.experienceYears} yrs exp
                            </span>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-3.5 text-slate-600">
                        <span className="block font-medium text-slate-800">
                          {nk.city}
                        </span>
                        <span className="block text-xs text-slate-500">
                          {nk.area}
                        </span>
                      </td>

                      <td className="px-5 py-3.5">
                        <div className="flex flex-wrap gap-1">
                          {nk.services.map((s) => (
                            <span
                              key={s.serviceType}
                              className="inline-flex rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700"
                            >
                              {SERVICE_TYPE_META[s.serviceType]?.shortLabel ||
                                s.serviceType}
                            </span>
                          ))}
                        </div>
                      </td>

                      <td className="px-5 py-3.5">
                        <span className="inline-flex items-center gap-1 text-xs tabular-nums text-slate-600">
                          <FileText className="h-3.5 w-3.5 text-slate-400" />
                          {nk.documents.length}
                        </span>
                      </td>

                      <td className="px-5 py-3.5 text-right tabular-nums text-slate-700">
                        <span className="inline-flex items-center gap-1">
                          <PhoneCall className="h-3.5 w-3.5 text-slate-400" />
                          {nk.stats.calls}
                        </span>
                      </td>

                      <td className="px-5 py-3.5 text-right tabular-nums text-emerald-700">
                        <span className="inline-flex items-center gap-1 font-medium">
                          <MessageCircle className="h-3.5 w-3.5" />
                          {nk.stats.whatsapp}
                        </span>
                      </td>

                      <td className="px-5 py-3.5">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                            nk.isActive
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {nk.isActive ? "Active" : "Inactive"}
                        </span>
                      </td>

                      <td className="px-5 py-3.5 text-right">
                        <div className="inline-flex items-center gap-2">
                          <Link
                            href={`/admin/nikah-khwans/${nk.id}`}
                            className="rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                          >
                            Stats &amp; Edit
                          </Link>
                          <button
                            type="button"
                            disabled={deletingId === nk.id}
                            onClick={() =>
                              setConfirmTarget({ id: nk.id, name: nk.name })
                            }
                            className="rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                            aria-label={`Remove ${nk.name}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Confirmation Dialog */}
      {confirmTarget ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-lg">
            <h2
              id="delete-dialog-title"
              className="text-lg font-semibold text-slate-900"
            >
              Remove Nikah Khwan
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Are you sure you want to remove{" "}
              <span className="font-semibold text-slate-900">
                {confirmTarget.name}
              </span>
              ? This will permanently delete their profile, uploaded documents,
              and tracked contact history.
            </p>
            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmTarget(null)}
                disabled={deletingId !== null}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                disabled={deletingId !== null}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
              >
                {deletingId !== null ? "Removing..." : "Remove"}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </AdminShell>
  );
}
