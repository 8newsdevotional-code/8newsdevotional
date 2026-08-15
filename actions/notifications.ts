"use server";

import { requireAdmin } from "@/services/auth.service";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { sanitizePlainText } from "@/lib/security/sanitize";

export async function sendPushNotificationAction(formData: FormData) {
  await requireAdmin("notifications.send");
  const title = sanitizePlainText(String(formData.get("title") ?? ""));
  const body = sanitizePlainText(String(formData.get("body") ?? ""));

  if (title.length < 3 || body.length < 8) {
    return { ok: false, message: "Notification title and body are required." };
  }

  const supabase = createSupabaseAdminClient();
  if (!supabase) return { ok: false, message: "Supabase service role is not configured." };

  const { error } = await (supabase as any).from("notifications").insert({
    title,
    body,
    status: "queued"
  });
  if (error) return { ok: false, message: error.message };

  return { ok: true, message: "Notification queued." };
}
