import { rolePermissions } from "@/constants/permissions";
import type { AdminProfile, Permission, UserRole } from "@/types";

export function hasPermission(profile: AdminProfile | null, permission: Permission) {
  return Boolean(profile?.permissions.includes(permission));
}

export function permissionsForRole(role: UserRole) {
  return rolePermissions[role];
}

export function isEditorialRole(role?: string | null) {
  return role === "super_admin" || role === "admin" || role === "editor" || role === "reporter";
}

export const demoAdminProfile: AdminProfile = {
  id: "demo-admin",
  email: "admin@8news.example",
  fullName: "8 NEWS Demo Admin",
  role: "super_admin",
  permissions: rolePermissions.super_admin
};
