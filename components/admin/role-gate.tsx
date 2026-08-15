import type { ReactNode } from "react";
import { hasPermission } from "@/lib/auth/permissions";
import type { AdminProfile, Permission } from "@/types";

export function RoleGate({
  profile,
  permission,
  children,
  fallback = null
}: {
  profile: AdminProfile | null;
  permission: Permission;
  children: ReactNode;
  fallback?: ReactNode;
}) {
  return hasPermission(profile, permission) ? <>{children}</> : <>{fallback}</>;
}
