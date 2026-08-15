import { headers } from "next/headers";
import type { ReactNode } from "react";
import { AdminShell } from "@/components/admin/admin-shell";
import { createMetadata } from "@/lib/seo/metadata";
import { getCurrentAdminProfile } from "@/services/auth.service";

export const metadata = createMetadata({
  title: "Admin | 8 NEWS Devotional",
  description: "8 NEWS Devotional editorial admin panel.",
  noIndex: true
});

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const headerStore = await headers();
  const pathname = headerStore.get("x-pathname");

  if (pathname?.startsWith("/admin/login")) {
    return <>{children}</>;
  }

  const profile = await getCurrentAdminProfile();
  return <AdminShell profile={profile}>{children}</AdminShell>;
}
