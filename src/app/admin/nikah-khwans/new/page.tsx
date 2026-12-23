import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { AdminShell } from "@/components/admin/AdminShell";
import { NikahKhwanForm } from "@/components/admin/NikahKhwanForm";

async function NewNikahKhwanContent() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  return (
    <AdminShell adminName={session.name} adminEmail={session.email}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-brand-ink">
            Add Nikah Khwan
          </h1>
          <p className="mt-1 text-sm text-brand-ink-secondary">
            Create a new Nikah Khwan profile with services, private tracked
            contact numbers, and verification documents.
          </p>
        </div>

        <NikahKhwanForm mode="create" />
      </div>
    </AdminShell>
  );
}

export default function NewNikahKhwanPage() {
  return (
    <Suspense
      fallback={<div className="min-h-screen bg-brand-bg" aria-busy="true" />}
    >
      <NewNikahKhwanContent />
    </Suspense>
  );
}
