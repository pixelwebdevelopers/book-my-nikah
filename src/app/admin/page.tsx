import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { AdminShell } from "@/components/admin/AdminShell";
import { AdminDashboardView } from "@/components/admin/AdminDashboardView";

async function AdminOverviewContent() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  return (
    <AdminShell adminName={session.name} adminEmail={session.email}>
      <AdminDashboardView />
    </AdminShell>
  );
}

export default function AdminHomePage() {
  return (
    <Suspense
      fallback={<div className="min-h-screen bg-brand-bg" aria-busy="true" />}
    >
      <AdminOverviewContent />
    </Suspense>
  );
}
