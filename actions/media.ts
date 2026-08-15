"use server";

import { requireAdmin } from "@/services/auth.service";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { sanitizePlainText } from "@/lib/security/sanitize";
import { mediaUploadSchema } from "@/lib/validators/media";

export async function uploadMediaAction(formData: FormData) {
  await requireAdmin("media.manage");

  const parsed = mediaUploadSchema.safeParse({
    title: formData.get("title"),
    altText: formData.get("altText") || undefined,
    bucket: formData.get("bucket") || "media"
  });
  const file = formData.get("file");

  if (!parsed.success || !(file instanceof File)) {
    return { ok: false, message: "Invalid upload payload." };
  }

  const supabase = createSupabaseAdminClient();
  if (!supabase) return { ok: false, message: "Supabase service role is not configured." };

  const safeName = `${crypto.randomUUID()}-${file.name.toLowerCase().replace(/[^a-z0-9.]+/g, "-")}`;
  const path = `${new Date().getFullYear()}/${safeName}`;

  const { error: uploadError } = await supabase.storage.from(parsed.data.bucket).upload(path, file, {
    cacheControl: "31536000",
    upsert: false,
    contentType: file.type
  });

  if (uploadError) return { ok: false, message: uploadError.message };

  const { data: publicData } = supabase.storage.from(parsed.data.bucket).getPublicUrl(path);
  const table = parsed.data.bucket === "videos" ? "videos" : "images";
  await (supabase as any).from(table).insert({
    title: sanitizePlainText(parsed.data.title),
    alt_text: parsed.data.altText ? sanitizePlainText(parsed.data.altText) : null,
    bucket: parsed.data.bucket,
    path,
    public_url: publicData.publicUrl,
    mime_type: file.type,
    size_bytes: file.size
  });

  return { ok: true, url: publicData.publicUrl, path };
}
