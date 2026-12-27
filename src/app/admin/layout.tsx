import { Suspense } from "react";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { AdminShell } from "@/components/admin/AdminShell";

export const metadata: Metadata = constructMetadata({
  title: "Admin Console",
  description: "BookMyNikah internal administration dashboard.",
  noIndex: true,
});

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={<div className="min-h-screen bg-brand-bg" aria-busy="true" />}
    >
      <AdminShell>{children}</AdminShell>
    </Suspense>
  );
}
