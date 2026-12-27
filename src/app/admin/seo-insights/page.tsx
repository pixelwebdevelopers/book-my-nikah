import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { AdminGoogleInsightsView } from "@/components/admin/AdminGoogleInsightsView";

async function AdminSeoInsightsContent() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  return <AdminGoogleInsightsView />;
}

export default function AdminSeoInsightsPage() {
  return (
    <Suspense
      fallback={
        <div
          className="flex min-h-[50vh] items-center justify-center"
          aria-busy="true"
        >
          <div className="h-7 w-7 animate-spin rounded-full border-2 border-brand-border border-t-brand-primary" />
        </div>
      }
    >
      <AdminSeoInsightsContent />
    </Suspense>
  );
}
