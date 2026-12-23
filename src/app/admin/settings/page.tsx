"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Loader2, Save } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";

export default function AdminSettingsPage() {
  const [gaMeasurementId, setGaMeasurementId] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/admin/settings")
      .then((res) => res.json())
      .then((json) => {
        if (json.settings?.gaMeasurementId) {
          setGaMeasurementId(json.settings.gaMeasurementId);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    setError("");

    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ gaMeasurementId }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to save settings.");
      setSaved(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save settings.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <AdminShell>
      <div className="max-w-2xl space-y-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-brand-ink">
            Platform Settings &amp; Analytics
          </h1>
          <p className="mt-1 text-sm text-brand-ink-secondary">
            Connect Google Analytics 4 alongside BookMyNikah&apos;s built-in
            MySQL visitor &amp; lead tracking.
          </p>
        </div>

        <form
          onSubmit={handleSave}
          className="space-y-5 rounded-xl border border-brand-border bg-white p-6"
        >
          {error ? (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          ) : null}

          {saved ? (
            <div className="flex items-center gap-2 rounded-lg border border-brand-border-strong bg-brand-primary-soft px-4 py-3 text-sm text-brand-primary">
              <CheckCircle2 className="h-4 w-4" />
              <span>Settings saved to MySQL.</span>
            </div>
          ) : null}

          <div>
            <label
              htmlFor="ga-id"
              className="block text-sm font-medium text-brand-ink"
            >
              Google Analytics 4 Measurement ID
            </label>
            <input
              id="ga-id"
              type="text"
              disabled={loading}
              value={gaMeasurementId}
              onChange={(e) => setGaMeasurementId(e.target.value)}
              placeholder="G-XXXXXXXXXX"
              className="mt-1.5 w-full rounded-lg border border-brand-border-strong px-3 py-2 text-sm focus:border-brand-accent focus:outline-none focus:ring-2 focus:ring-brand-accent/20"
            />
            <p className="mt-1.5 text-xs text-brand-ink-secondary">
              You can also set <code>NEXT_PUBLIC_GA_MEASUREMENT_ID</code> in
              Hostinger environment variables. First-party MySQL visitor &amp;
              Call/WhatsApp tracking always runs automatically.
            </p>
          </div>

          <button
            type="submit"
            disabled={saving || loading}
            className="inline-flex items-center gap-2 rounded-lg bg-brand-accent px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-accent-hover disabled:opacity-60"
          >
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            <span>{saving ? "Saving..." : "Save Settings"}</span>
          </button>
        </form>
      </div>
    </AdminShell>
  );
}
