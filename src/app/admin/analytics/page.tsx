import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { AdminShell } from "@/components/admin/AdminShell";
import { AdminAnalyticsView } from "@/components/admin/AdminAnalyticsView";

async function AdminAnalyticsContent() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  return (
    <AdminShell adminName={session.name} adminEmail={session.email}>
      <AdminAnalyticsView />
    </AdminShell>
  );
}

export default function AdminAnalyticsPage() {
  return (
    <Suspense
      fallback={<div className="min-h-screen bg-slate-50" aria-busy="true" />}
    >
      <AdminAnalyticsContent />
    </Suspense>
  );
}
