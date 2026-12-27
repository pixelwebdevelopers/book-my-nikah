import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { AdminSupportView } from "@/components/admin/AdminSupportView";

async function AdminSupportContent() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  return <AdminSupportView />;
}

export default function AdminSupportPage() {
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
      <AdminSupportContent />
    </Suspense>
  );
}
