"use client";

import { useCallback, useEffect, useState } from "react";
import {
  CheckCircle2,
  Clock,
  Inbox,
  Mail,
  MessageSquare,
  PhoneCall,
  RefreshCw,
  Trash2,
} from "lucide-react";

type InquiryStatus = "NEW" | "IN_PROGRESS" | "RESOLVED";

interface SupportInquiryItem {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  status: InquiryStatus;
  createdAt: string;
}

interface SupportResponse {
  inquiries: SupportInquiryItem[];
  counts: {
    total: number;
    NEW: number;
    IN_PROGRESS: number;
    RESOLVED: number;
  };
}

const STATUS_BADGE: Record<InquiryStatus, { label: string; className: string }> =
  {
    NEW: {
      label: "New",
      className: "bg-brand-accent-soft text-brand-accent-ink",
    },
    IN_PROGRESS: {
      label: "In Progress",
      className: "bg-amber-100 text-amber-800",
    },
    RESOLVED: {
      label: "Resolved",
      className: "bg-emerald-100 text-emerald-800",
    },
  };

export function AdminSupportView() {
  const [statusFilter, setStatusFilter] = useState<"ALL" | InquiryStatus>("ALL");
  const [search, setSearch] = useState("");
  const [data, setData] = useState<SupportResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<number | null>(null);

  const loadInquiries = useCallback(async (filter: "ALL" | InquiryStatus) => {
    setLoading(true);
    try {
      const qs = filter === "ALL" ? "" : `?status=${filter}`;
      const res = await fetch(`/api/admin/support${qs}`);
      if (res.ok) {
        const json = (await res.json()) as SupportResponse;
        setData(json);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadInquiries(statusFilter);
  }, [statusFilter, loadInquiries]);

  async function handleStatusChange(id: number, newStatus: InquiryStatus) {
    setUpdatingId(id);
    try {
      const res = await fetch("/api/admin/support", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: newStatus }),
      });
      if (res.ok) {
        await loadInquiries(statusFilter);
      }
    } finally {
      setUpdatingId(null);
    }
  }

  async function handleDelete(id: number) {
    setUpdatingId(id);
    try {
      const res = await fetch(`/api/admin/support?id=${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        await loadInquiries(statusFilter);
      }
    } finally {
      setUpdatingId(null);
    }
  }

  const filtered = (data?.inquiries || []).filter((item) => {
    if (!search.trim()) return true;
    const q = search.trim().toLowerCase();
    return (
      item.name.toLowerCase().includes(q) ||
      item.email.toLowerCase().includes(q) ||
      item.subject.toLowerCase().includes(q) ||
      item.message.toLowerCase().includes(q) ||
      (item.phone && item.phone.toLowerCase().includes(q))
    );
  });

  const counts = data?.counts || {
    total: 0,
    NEW: 0,
    IN_PROGRESS: 0,
    RESOLVED: 0,
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-brand-ink">
            Contact Support Inquiries
          </h1>
          <p className="mt-1 text-sm text-brand-ink-secondary">
            Messages submitted from the public Contact Support page.
          </p>
        </div>

        <button
          type="button"
          onClick={() => loadInquiries(statusFilter)}
          disabled={loading}
          className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-brand-border bg-white px-3 py-2 text-xs font-medium text-brand-ink hover:bg-brand-surface-warm disabled:opacity-60"
        >
          <RefreshCw
            className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
          />
          <span>Refresh</span>
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-brand-border bg-white p-5">
          <div className="flex items-center justify-between text-xs font-medium text-brand-ink-muted">
            <span>Total Inquiries</span>
            <Inbox className="h-4 w-4 text-brand-primary" />
          </div>
          <p className="mt-2 font-serif text-2xl font-bold tabular-nums text-brand-ink">
            {counts.total}
          </p>
        </div>

        <div className="rounded-2xl border border-brand-border bg-white p-5">
          <div className="flex items-center justify-between text-xs font-medium text-brand-ink-muted">
            <span>New</span>
            <MessageSquare className="h-4 w-4 text-brand-accent-ink" />
          </div>
          <p className="mt-2 font-serif text-2xl font-bold tabular-nums text-brand-ink">
            {counts.NEW}
          </p>
        </div>

        <div className="rounded-2xl border border-brand-border bg-white p-5">
          <div className="flex items-center justify-between text-xs font-medium text-brand-ink-muted">
            <span>In Progress</span>
            <Clock className="h-4 w-4 text-amber-600" />
          </div>
          <p className="mt-2 font-serif text-2xl font-bold tabular-nums text-brand-ink">
            {counts.IN_PROGRESS}
          </p>
        </div>

        <div className="rounded-2xl border border-brand-border bg-white p-5">
          <div className="flex items-center justify-between text-xs font-medium text-brand-ink-muted">
            <span>Resolved</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="mt-2 font-serif text-2xl font-bold tabular-nums text-brand-ink">
            {counts.RESOLVED}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 rounded-2xl border border-brand-border bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: "ALL", label: "All" },
              { id: "NEW", label: "New" },
              { id: "IN_PROGRESS", label: "In Progress" },
              { id: "RESOLVED", label: "Resolved" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                statusFilter === tab.id
                  ? "bg-brand-primary text-white"
                  : "border border-brand-border bg-brand-bg text-brand-ink-secondary hover:border-brand-accent"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name, email, subject..."
          className="w-full rounded-lg border border-brand-border bg-brand-bg px-3 py-1.5 text-xs text-brand-ink sm:w-64"
        />
      </div>

      {/* Inquiries List */}
      {loading ? (
        <div className="space-y-3">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-32 animate-pulse rounded-2xl border border-brand-border bg-white"
            />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-brand-border bg-white p-10 text-center text-sm text-brand-ink-secondary">
          No support inquiries found.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((item) => {
            const badge = STATUS_BADGE[item.status] || STATUS_BADGE.NEW;
            return (
              <article
                key={item.id}
                className="rounded-2xl border border-brand-border bg-white p-5 shadow-xs sm:p-6"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-serif text-lg font-bold text-brand-ink">
                        {item.subject}
                      </h2>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${badge.className}`}
                      >
                        {badge.label}
                      </span>
                    </div>

                    <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-brand-ink-secondary">
                      <span className="font-semibold text-brand-ink">
                        {item.name}
                      </span>
                      <a
                        href={`mailto:${item.email}`}
                        className="inline-flex items-center gap-1 text-brand-primary hover:underline"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        {item.email}
                      </a>
                      {item.phone ? (
                        <a
                          href={`tel:${item.phone}`}
                          className="inline-flex items-center gap-1 text-brand-primary hover:underline"
                        >
                          <PhoneCall className="h-3.5 w-3.5" />
                          {item.phone}
                        </a>
                      ) : null}
                      <span className="text-brand-ink-muted">
                        {new Date(item.createdAt).toLocaleString("en-PK", {
                          dateStyle: "medium",
                          timeStyle: "short",
                        })}
                      </span>
                    </div>
                  </div>

                  {/* Status Controls */}
                  <div className="flex shrink-0 items-center gap-2">
                    <select
                      aria-label={`Status for ${item.name}`}
                      value={item.status}
                      disabled={updatingId === item.id}
                      onChange={(e) =>
                        handleStatusChange(
                          item.id,
                          e.target.value as InquiryStatus
                        )
                      }
                      className="rounded-lg border border-brand-border bg-brand-bg px-2.5 py-1.5 text-xs font-medium text-brand-ink"
                    >
                      <option value="NEW">New</option>
                      <option value="IN_PROGRESS">In Progress</option>
                      <option value="RESOLVED">Resolved</option>
                    </select>

                    <button
                      type="button"
                      disabled={updatingId === item.id}
                      onClick={() => handleDelete(item.id)}
                      aria-label="Delete inquiry"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-brand-border text-brand-ink-muted transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-700 disabled:opacity-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <p className="mt-4 whitespace-pre-line rounded-xl border border-brand-border bg-brand-bg p-4 text-sm leading-relaxed text-brand-ink-secondary">
                  {item.message}
                </p>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
