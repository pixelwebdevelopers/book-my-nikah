import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { NikahKhwanForm } from "@/components/admin/NikahKhwanForm";

async function NewNikahKhwanContent() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-brand-ink">
          Add Nikah Khawan
        </h1>
        <p className="mt-1 text-sm text-brand-ink-secondary">
          Create a new Nikah Khawan profile with services, private tracked
          contact numbers, and verification documents.
        </p>
      </div>

      <NikahKhwanForm mode="create" />
    </div>
  );
}

export default function NewNikahKhwanPage() {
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
      <NewNikahKhwanContent />
    </Suspense>
  );
}
