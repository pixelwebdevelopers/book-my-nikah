import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { AdminShell } from "@/components/admin/AdminShell";
import { AdminSupportView } from "@/components/admin/AdminSupportView";

async function AdminSupportContent() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  return (
    <AdminShell adminName={session.name} adminEmail={session.email}>
      <AdminSupportView />
    </AdminShell>
  );
}

export default function AdminSupportPage() {
  return (
    <Suspense
      fallback={<div className="min-h-screen bg-brand-bg" aria-busy="true" />}
    >
      <AdminSupportContent />
    </Suspense>
  );
}
