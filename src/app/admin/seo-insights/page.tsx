import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { AdminShell } from "@/components/admin/AdminShell";
import { AdminGoogleInsightsView } from "@/components/admin/AdminGoogleInsightsView";

async function AdminSeoInsightsContent() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  return (
    <AdminShell adminName={session.name} adminEmail={session.email}>
      <AdminGoogleInsightsView />
    </AdminShell>
  );
}

export default function AdminSeoInsightsPage() {
  return (
    <Suspense
      fallback={<div className="min-h-screen bg-brand-bg" aria-busy="true" />}
    >
      <AdminSeoInsightsContent />
    </Suspense>
  );
}
