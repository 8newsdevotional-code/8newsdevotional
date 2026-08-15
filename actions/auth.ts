"use server";

import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { loginSchema, resetPasswordSchema } from "@/lib/validators/auth";

export async function loginAction(formData: FormData) {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password")
  });

  if (!parsed.success) return { ok: false, message: "Invalid credentials format." };

  const supabase = await createSupabaseServerClient();
  if (!supabase) return { ok: false, message: "Supabase environment variables are not configured." };

  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) return { ok: false, message: error.message };

  redirect(String(formData.get("next") || "/admin"));
}

export async function resetPasswordAction(formData: FormData) {
  const parsed = resetPasswordSchema.safeParse({ email: formData.get("email") });
  if (!parsed.success) return { ok: false, message: "Invalid email." };

  const supabase = await createSupabaseServerClient();
  if (!supabase) return { ok: false, message: "Supabase environment variables are not configured." };

  const { error } = await supabase.auth.resetPasswordForEmail(parsed.data.email, {
    redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/admin/login`
  });
  if (error) return { ok: false, message: error.message };
  return { ok: true, message: "Password reset email sent." };
}

export async function logoutAction() {
  const supabase = await createSupabaseServerClient();
  await supabase?.auth.signOut();
  redirect("/admin/login");
}
