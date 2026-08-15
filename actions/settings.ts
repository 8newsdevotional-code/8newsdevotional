"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/services/auth.service";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { sanitizePlainText } from "@/lib/security/sanitize";

export async function saveSettingAction(formData: FormData) {
  await requireAdmin("settings.manage");
  const key = sanitizePlainText(String(formData.get("key") ?? ""));
  const value = sanitizePlainText(String(formData.get("value") ?? ""));
  const supabase = createSupabaseAdminClient();

  if (!key || !value) return { ok: false, message: "Key and value are required." };
  if (!supabase) return { ok: false, message: "Supabase service role is not configured." };

  const { error } = await (supabase as any)
    .from("settings")
    .upsert({ key, value, updated_at: new Date().toISOString() }, { onConflict: "key" });

  if (error) return { ok: false, message: error.message };
  revalidatePath("/");
  return { ok: true, message: "Setting saved." };
}

export async function savePanchangamAction(formData: FormData) {
  await requireAdmin("settings.manage");
  const supabase = createSupabaseAdminClient();
  if (!supabase) return { ok: false, message: "Supabase service role is not configured." };

  const payload = {
    date: String(formData.get("date") ?? new Date().toISOString().slice(0, 10)),
    tithi: sanitizePlainText(String(formData.get("tithi") ?? "")),
    nakshatram: sanitizePlainText(String(formData.get("nakshatram") ?? "")),
    yoga: sanitizePlainText(String(formData.get("yoga") ?? "")),
    karana: sanitizePlainText(String(formData.get("karana") ?? "")),
    sunrise: sanitizePlainText(String(formData.get("sunrise") ?? "")),
    sunset: sanitizePlainText(String(formData.get("sunset") ?? "")),
    rahukalam: sanitizePlainText(String(formData.get("rahukalam") ?? "")),
    yamagandam: sanitizePlainText(String(formData.get("yamagandam") ?? "")),
    festivals: String(formData.get("festivals") ?? "")
      .split(",")
      .map((item) => sanitizePlainText(item))
      .filter(Boolean)
  };

  const { error } = await (supabase as any).from("panchangam_entries").upsert(payload, { onConflict: "date" });
  if (error) return { ok: false, message: error.message };
  revalidatePath("/");
  revalidatePath("/panchangam");
  return { ok: true, message: "Panchangam saved." };
}
