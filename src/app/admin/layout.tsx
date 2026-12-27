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
  return <AdminShell>{children}</AdminShell>;
}
