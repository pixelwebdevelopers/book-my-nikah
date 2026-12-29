"use client";

import { useEffect, useState } from "react";
import { AlertTriangle, CheckCircle2, Loader2, RotateCcw, Save } from "lucide-react";

export default function AdminSettingsPage() {
  const [gaMeasurementId, setGaMeasurementId] = useState("");
  const [showCallStatsInAdmin, setShowCallStatsInAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  const [confirmReset, setConfirmReset] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [resetMessage, setResetMessage] = useState("");

  useEffect(() => {
    fetch("/api/admin/settings")
      .then((res) => res.json())
      .then((json) => {
        if (json.settings?.gaMeasurementId) {
          setGaMeasurementId(json.settings.gaMeasurementId);
        }
        setShowCallStatsInAdmin(Boolean(json.settings?.showCallStatsInAdmin));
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
        body: JSON.stringify({ gaMeasurementId, showCallStatsInAdmin }),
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

  async function handleResetCounts() {
    setResetting(true);
    setResetMessage("");
    setError("");
    try {
      const res = await fetch("/api/admin/settings/reset-counts", {
        method: "POST",
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to reset counts.");
      setResetMessage(
        `Reset complete: cleared ${json.deletedCount ?? 0} tracked Call & WhatsApp records. All Nikah Khawan counts are now 0.`
      );
      setConfirmReset(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to reset counts.");
    } finally {
      setResetting(false);
    }
  }

  return (
      <div className="max-w-2xl space-y-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-brand-ink">
            Platform Settings &amp; Analytics
          </h1>
          <p className="mt-1 text-sm text-brand-ink-secondary">
            Manage Google Analytics 4, admin visibility options, and reset test
            lead counters.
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
              WhatsApp tracking always runs automatically.
            </p>
          </div>

          <div className="flex items-start justify-between gap-4 rounded-lg border border-brand-border bg-brand-surface-subtle p-4">
            <div>
              <label
                htmlFor="show-calls-toggle"
                className="block text-sm font-medium text-brand-ink"
              >
                Show Call Stats &amp; Columns in Admin Panel
              </label>
              <p className="mt-1 text-xs text-brand-ink-secondary">
                Keep this off while only WhatsApp buttons are active on the
                website. Turn it on anytime when you enable Call buttons.
              </p>
            </div>
            <input
              id="show-calls-toggle"
              type="checkbox"
              disabled={loading}
              checked={showCallStatsInAdmin}
              onChange={(e) => setShowCallStatsInAdmin(e.target.checked)}
              className="mt-1 h-4 w-4 rounded border-brand-border-strong accent-brand-accent"
            />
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

        {/* Testing / Reset Counters */}
        <section className="space-y-4 rounded-xl border border-brand-border bg-white p-6">
          <div>
            <h2 className="text-base font-semibold text-brand-ink">
              Reset Call &amp; WhatsApp Counts
            </h2>
            <p className="mt-1 text-xs text-brand-ink-secondary">
              Clear all tracked Call &amp; WhatsApp click events so every Nikah
              Khawan&apos;s counter starts back at 0 (useful after testing).
            </p>
          </div>

          {resetMessage ? (
            <div className="flex items-center gap-2 rounded-lg border border-brand-border-strong bg-brand-primary-soft px-4 py-3 text-sm text-brand-primary">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{resetMessage}</span>
            </div>
          ) : null}

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => {
                setResetMessage("");
                setConfirmReset(true);
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-100"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Reset All Call &amp; WhatsApp Counts to 0</span>
            </button>
          ) : (
            <div className="space-y-3 rounded-lg border border-red-200 bg-red-50 p-4">
              <div className="flex items-start gap-2 text-sm text-red-800">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                <p>
                  This will permanently delete all recorded Call and WhatsApp
                  click events and reset every Nikah Khawan&apos;s count to{" "}
                  <strong>0</strong>. Continue?
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={resetting}
                  onClick={handleResetCounts}
                  className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-60"
                >
                  {resetting ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <RotateCcw className="h-3.5 w-3.5" />
                  )}
                  <span>{resetting ? "Resetting..." : "Yes, Reset to 0"}</span>
                </button>
                <button
                  type="button"
                  disabled={resetting}
                  onClick={() => setConfirmReset(false)}
                  className="rounded-lg border border-brand-border-strong bg-white px-3.5 py-2 text-xs font-medium text-brand-ink hover:bg-brand-surface-warm"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
  );
}
