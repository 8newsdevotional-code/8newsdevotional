import { redirect } from "next/navigation";
import { demoAdminProfile, isEditorialRole, permissionsForRole } from "@/lib/auth/permissions";
import { createSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase/server";
import type { AdminProfile, Permission, UserRole } from "@/types";

export async function getCurrentAdminProfile(): Promise<AdminProfile | null> {
  if (!isSupabaseConfigured()) return demoAdminProfile;

  const supabase = await createSupabaseServerClient();
  if (!supabase) return null;

  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data, error } = await (supabase as any)
    .from("users")
    .select("id,email,full_name,avatar_url,is_active,roles(name)")
    .eq("id", user.id)
    .maybeSingle();

  if (error || !data?.is_active) return null;

  const role = data.roles?.name as UserRole;
  if (!isEditorialRole(role)) return null;

  return {
    id: data.id,
    email: data.email,
    fullName: data.full_name,
    avatarUrl: data.avatar_url ?? undefined,
    role,
    permissions: permissionsForRole(role)
  };
}

export async function requireAdmin(permission?: Permission) {
  const profile = await getCurrentAdminProfile();
  if (!profile) redirect("/admin/login");
  if (permission && !profile.permissions.includes(permission)) {
    throw new Error("You do not have permission to perform this action.");
  }
  return profile;
}
