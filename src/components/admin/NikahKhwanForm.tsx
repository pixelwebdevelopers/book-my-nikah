"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  FileText,
  ImagePlus,
  Loader2,
  Plus,
  Trash2,
  Upload,
} from "lucide-react";
import {
  DOCUMENT_TYPE_META,
  SERVICE_TYPE_META,
  type DocumentTypeKey,
  type ServiceTypeKey,
} from "@/lib/nikah-khwan";

export interface DocumentDraft {
  title: string;
  documentType: DocumentTypeKey;
  fileUrl: string;
  fileName: string;
  fileSize?: number | null;
  mimeType?: string | null;
}

export interface ServiceDraft {
  serviceType: ServiceTypeKey;
  startingFee?: number | null;
  notes?: string | null;
}

export interface NikahKhwanFormInitial {
  id?: number;
  name: string;
  avatarUrl?: string | null;
  city: string;
  area: string;
  experienceYears: number;
  qualification?: string | null;
  languages?: string | null;
  licenseNumber?: string | null;
  feeRange?: string | null;
  bio?: string | null;
  phoneNumber: string;
  whatsappNumber: string;
  isVerified: boolean;
  isActive: boolean;
  services: ServiceDraft[];
  documents: DocumentDraft[];
}

interface NikahKhwanFormProps {
  mode: "create" | "edit";
  initial?: NikahKhwanFormInitial;
}

export function NikahKhwanForm({ mode, initial }: NikahKhwanFormProps) {
  const router = useRouter();

  const [name, setName] = useState(initial?.name || "");
  const [avatarUrl, setAvatarUrl] = useState(initial?.avatarUrl || "");
  const [city, setCity] = useState(initial?.city || "");
  const [area, setArea] = useState(initial?.area || "");
  const [experienceYears, setExperienceYears] = useState(
    String(initial?.experienceYears ?? 0)
  );
  const [qualification, setQualification] = useState(
    initial?.qualification || ""
  );
  const [languages, setLanguages] = useState(
    initial?.languages || "Urdu, English, Arabic"
  );
  const [licenseNumber, setLicenseNumber] = useState(
    initial?.licenseNumber || ""
  );
  const [feeRange, setFeeRange] = useState(initial?.feeRange || "");
  const [bio, setBio] = useState(initial?.bio || "");
  const [phoneNumber, setPhoneNumber] = useState(initial?.phoneNumber || "");
  const [whatsappNumber, setWhatsappNumber] = useState(
    initial?.whatsappNumber || ""
  );
  const [isVerified, setIsVerified] = useState(initial?.isVerified ?? false);
  const [isActive, setIsActive] = useState(initial?.isActive ?? true);

  const [selectedServices, setSelectedServices] = useState<
    Record<ServiceTypeKey, { enabled: boolean; startingFee: string }>
  >(() => {
    const map: Record<
      ServiceTypeKey,
      { enabled: boolean; startingFee: string }
    > = {
      TRADITIONAL_NIKAH: { enabled: false, startingFee: "" },
      ONLINE_NIKAH: { enabled: false, startingFee: "" },
      COURT_MARRIAGE: { enabled: false, startingFee: "" },
    };
    for (const s of initial?.services || []) {
      map[s.serviceType] = {
        enabled: true,
        startingFee: s.startingFee != null ? String(s.startingFee) : "",
      };
    }
    return map;
  });

  const [documents, setDocuments] = useState<DocumentDraft[]>(
    initial?.documents || []
  );
  const [docTitle, setDocTitle] = useState("");
  const [docType, setDocType] = useState<DocumentTypeKey>("CNIC");

  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [uploadingDoc, setUploadingDoc] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleAvatarUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingAvatar(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("kind", "avatar");
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Avatar upload failed");
      setAvatarUrl(data.fileUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Avatar upload failed");
    } finally {
      setUploadingAvatar(false);
    }
  }

  async function handleDocumentUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingDoc(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("kind", "document");
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Document upload failed");

      const title =
        docTitle.trim() ||
        DOCUMENT_TYPE_META[docType].label ||
        file.name;

      setDocuments((prev) => [
        ...prev,
        {
          title,
          documentType: docType,
          fileUrl: data.fileUrl,
          fileName: data.fileName,
          fileSize: data.fileSize,
          mimeType: data.mimeType,
        },
      ]);
      setDocTitle("");
      e.target.value = "";
    } catch (err) {
      setError(err instanceof Error ? err.message : "Document upload failed");
    } finally {
      setUploadingDoc(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const services = (Object.keys(selectedServices) as ServiceTypeKey[])
      .filter((key) => selectedServices[key].enabled)
      .map((key) => ({
        serviceType: key,
        startingFee: selectedServices[key].startingFee
          ? Number(selectedServices[key].startingFee)
          : null,
      }));

    if (services.length === 0) {
      setError("Please select at least one service offered by this Nikah Khwan.");
      return;
    }

    setSaving(true);
    try {
      const url =
        mode === "create"
          ? "/api/admin/nikah-khwans"
          : `/api/admin/nikah-khwans/${initial?.id}`;

      const res = await fetch(url, {
        method: mode === "create" ? "POST" : "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          avatarUrl: avatarUrl || null,
          city,
          area,
          experienceYears: Number(experienceYears) || 0,
          qualification,
          languages,
          licenseNumber,
          feeRange,
          bio,
          phoneNumber,
          whatsappNumber,
          isVerified,
          isActive,
          services,
          documents,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to save Nikah Khwan.");
      }

      router.push("/admin/nikah-khwans");
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to save Nikah Khwan."
      );
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error ? (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Left 2 columns: Profile, Location, Services */}
        <div className="space-y-6 xl:col-span-2">
          <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <h2 className="text-base font-semibold text-slate-900">
              Basic Information
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2 flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-full border border-slate-200 bg-slate-100">
                  {avatarUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={avatarUrl}
                      alt={name || "Nikah Khwan preview"}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-slate-400">
                      <ImagePlus className="h-6 w-6" />
                    </div>
                  )}
                </div>
                <div>
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">
                    {uploadingAvatar ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Upload className="h-4 w-4" />
                    )}
                    <span>
                      {uploadingAvatar ? "Uploading..." : "Upload Picture"}
                    </span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleAvatarUpload}
                      className="hidden"
                    />
                  </label>
                  <p className="mt-1.5 text-xs text-slate-500">
                    JPG, PNG or WebP up to 10MB.
                  </p>
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-slate-700">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Maulana Ahmad Raza Qadri"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">
                  City *
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Lahore"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">
                  Area / Locality *
                </label>
                <input
                  type="text"
                  required
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  placeholder="e.g. DHA Phase 5 / Gulberg"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">
                  Experience (Years)
                </label>
                <input
                  type="number"
                  min={0}
                  max={80}
                  value={experienceYears}
                  onChange={(e) => setExperienceYears(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm tabular-nums focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">
                  Qualification
                </label>
                <input
                  type="text"
                  value={qualification}
                  onChange={(e) => setQualification(e.target.value)}
                  placeholder="e.g. Dars-e-Nizami / Registered Nikah Registrar"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">
                  Languages Spoken
                </label>
                <input
                  type="text"
                  value={languages}
                  onChange={(e) => setLanguages(e.target.value)}
                  placeholder="e.g. Urdu, English, Arabic, Punjabi"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">
                  License / Registration No.
                </label>
                <input
                  type="text"
                  value={licenseNumber}
                  onChange={(e) => setLicenseNumber(e.target.value)}
                  placeholder="e.g. UC-42-NR-109"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-slate-700">
                  Bio / Introduction
                </label>
                <textarea
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Brief overview of experience, ceremony style, and availability..."
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                />
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <h2 className="text-base font-semibold text-slate-900">
              Services Offered *
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Select all Nikah services this officiant provides.
            </p>
            <div className="mt-4 space-y-3">
              {(Object.keys(SERVICE_TYPE_META) as ServiceTypeKey[]).map(
                (key) => {
                  const meta = SERVICE_TYPE_META[key];
                  const state = selectedServices[key];
                  return (
                    <div
                      key={key}
                      className={`flex flex-col gap-3 rounded-lg border p-3.5 sm:flex-row sm:items-center sm:justify-between ${
                        state.enabled
                          ? "border-emerald-600 bg-emerald-50/40"
                          : "border-slate-200 bg-white"
                      }`}
                    >
                      <label className="flex cursor-pointer items-start gap-3">
                        <input
                          type="checkbox"
                          checked={state.enabled}
                          onChange={(e) =>
                            setSelectedServices((prev) => ({
                              ...prev,
                              [key]: {
                                ...prev[key],
                                enabled: e.target.checked,
                              },
                            }))
                          }
                          className="mt-0.5 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600"
                        />
                        <div>
                          <span className="block text-sm font-medium text-slate-900">
                            {meta.label}
                          </span>
                          <span className="block text-xs text-slate-500">
                            {meta.description}
                          </span>
                        </div>
                      </label>

                      {state.enabled ? (
                        <div className="sm:w-44">
                          <input
                            type="number"
                            min={0}
                            placeholder="Starting fee (PKR)"
                            value={state.startingFee}
                            onChange={(e) =>
                              setSelectedServices((prev) => ({
                                ...prev,
                                [key]: {
                                  ...prev[key],
                                  startingFee: e.target.value,
                                },
                              }))
                            }
                            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs tabular-nums focus:border-emerald-600 focus:outline-none"
                          />
                        </div>
                      ) : null}
                    </div>
                  );
                }
              )}
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <h2 className="text-base font-semibold text-slate-900">
              Verification Documents (3–4 Documents)
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Upload CNIC, Nikah Registrar License, Qualification Certificates,
              or supporting PDFs/images.
            </p>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <input
                type="text"
                value={docTitle}
                onChange={(e) => setDocTitle(e.target.value)}
                placeholder="Document title (e.g. CNIC Front)"
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
              />
              <select
                value={docType}
                onChange={(e) => setDocType(e.target.value as DocumentTypeKey)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
              >
                {(Object.keys(DOCUMENT_TYPE_META) as DocumentTypeKey[]).map(
                  (key) => (
                    <option key={key} value={key}>
                      {DOCUMENT_TYPE_META[key].label}
                    </option>
                  )
                )}
              </select>
              <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-emerald-600 bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700 hover:bg-emerald-100">
                {uploadingDoc ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Plus className="h-4 w-4" />
                )}
                <span>{uploadingDoc ? "Uploading..." : "Upload Document"}</span>
                <input
                  type="file"
                  accept="application/pdf,image/jpeg,image/png,image/webp"
                  onChange={handleDocumentUpload}
                  className="hidden"
                />
              </label>
            </div>

            {documents.length > 0 ? (
              <ul className="mt-4 divide-y divide-slate-200 rounded-lg border border-slate-200">
                {documents.map((doc, idx) => (
                  <li
                    key={`${doc.fileUrl}-${idx}`}
                    className="flex items-center justify-between gap-3 px-4 py-3 text-sm"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <FileText className="h-4 w-4 shrink-0 text-slate-400" />
                      <div className="min-w-0">
                        <a
                          href={doc.fileUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="block truncate font-medium text-emerald-700 hover:underline"
                        >
                          {doc.title}
                        </a>
                        <span className="block truncate text-xs text-slate-500">
                          {DOCUMENT_TYPE_META[doc.documentType]?.label ||
                            doc.documentType}{" "}
                          · {doc.fileName}
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setDocuments((prev) => prev.filter((_, i) => i !== idx))
                      }
                      className="rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                      aria-label={`Remove ${doc.title}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 rounded-lg border border-dashed border-slate-200 px-4 py-6 text-center text-xs text-slate-500">
                No documents uploaded yet. Upload up to 3–4 verification
                documents above.
              </p>
            )}
          </section>
        </div>

        {/* Right column: Private Contact Numbers & Status */}
        <div className="space-y-6">
          <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <h2 className="text-base font-semibold text-slate-900">
              Tracked Contact Numbers
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Numbers are kept private on the server. Visitors click Call or
              WhatsApp buttons which log billable events before redirecting.
            </p>
            <div className="mt-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700">
                  Phone Number (Call) *
                </label>
                <input
                  type="tel"
                  required
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="e.g. +923001234567"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm tabular-nums focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">
                  WhatsApp Number *
                </label>
                <input
                  type="tel"
                  required
                  value={whatsappNumber}
                  onChange={(e) => setWhatsappNumber(e.target.value)}
                  placeholder="e.g. +923001234567"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm tabular-nums focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">
                  Fee Range Display (Optional)
                </label>
                <input
                  type="text"
                  value={feeRange}
                  onChange={(e) => setFeeRange(e.target.value)}
                  placeholder="e.g. PKR 10,000 - 25,000"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                />
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <h2 className="text-base font-semibold text-slate-900">
              Visibility &amp; Verification
            </h2>
            <div className="mt-4 space-y-3">
              <label className="flex cursor-pointer items-center justify-between rounded-lg border border-slate-200 p-3">
                <div>
                  <span className="block text-sm font-medium text-slate-900">
                    Verified Badge
                  </span>
                  <span className="block text-xs text-slate-500">
                    Mark after reviewing documents
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={isVerified}
                  onChange={(e) => setIsVerified(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600"
                />
              </label>

              <label className="flex cursor-pointer items-center justify-between rounded-lg border border-slate-200 p-3">
                <div>
                  <span className="block text-sm font-medium text-slate-900">
                    Active Listing
                  </span>
                  <span className="block text-xs text-slate-500">
                    Show on public marketplace
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600"
                />
              </label>
            </div>
          </section>

          <div className="flex items-center gap-3">
            <button
              type="submit"
              disabled={saving}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 disabled:opacity-60"
            >
              {saving ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : mode === "create" ? (
                "Create Nikah Khwan"
              ) : (
                "Save Changes"
              )}
            </button>
            <button
              type="button"
              onClick={() => router.back()}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
