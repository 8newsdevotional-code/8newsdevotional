"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { requireAdmin } from "@/services/auth.service";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { sanitizeHtml, sanitizePlainText } from "@/lib/security/sanitize";
import { articleSchema } from "@/lib/validators/article";
import { readingTimeFromText, slugify } from "@/lib/utils";

export async function saveArticleAction(formData: FormData) {
  await requireAdmin(formData.get("status") === "published" ? "articles.publish" : "articles.create");

  const content = String(formData.get("content") ?? "");
  const parsed = articleSchema.safeParse({
    id: formData.get("id") || undefined,
    title: formData.get("title"),
    subtitle: formData.get("subtitle") || undefined,
    slug: formData.get("slug") || slugify(String(formData.get("title") ?? "")),
    excerpt: formData.get("excerpt"),
    content,
    categoryId: formData.get("categoryId"),
    tagIds: String(formData.get("tagIds") ?? "")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean),
    heroImageUrl: formData.get("heroImageUrl"),
    imageAlt: formData.get("imageAlt"),
    status: formData.get("status"),
    publishedAt: formData.get("publishedAt") || undefined,
    featured: formData.get("featured") === "on",
    breaking: formData.get("breaking") === "on",
    seoTitle: formData.get("seoTitle") || undefined,
    seoDescription: formData.get("seoDescription") || undefined
  });

  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0]?.message ?? "Article validation failed." };
  }

  const supabase = createSupabaseAdminClient();
  if (!supabase) return { ok: false, message: "Supabase service role is not configured." };

  const payload = {
    slug: parsed.data.slug,
    title: sanitizePlainText(parsed.data.title),
    subtitle: parsed.data.subtitle ? sanitizePlainText(parsed.data.subtitle) : null,
    excerpt: sanitizePlainText(parsed.data.excerpt),
    content: sanitizeHtml(parsed.data.content)
      .split(/\n{2,}/)
      .map((paragraph) => paragraph.trim())
      .filter(Boolean),
    category_id: parsed.data.categoryId,
    hero_image_url: parsed.data.heroImageUrl,
    image_alt: sanitizePlainText(parsed.data.imageAlt),
    status: parsed.data.status,
    published_at: parsed.data.publishedAt ?? (parsed.data.status === "published" ? new Date().toISOString() : null),
    reading_time: readingTimeFromText(parsed.data.content),
    featured: parsed.data.featured,
    breaking: parsed.data.breaking,
    seo_title: parsed.data.seoTitle ?? null,
    seo_description: parsed.data.seoDescription ?? null
  };

  const query = parsed.data.id
    ? (supabase as any).from("articles").update(payload).eq("id", parsed.data.id).select("id").single()
    : (supabase as any).from("articles").insert(payload).select("id").single();

  const { data, error } = await query;
  if (error) return { ok: false, message: error.message };

  if (parsed.data.tagIds.length) {
    await (supabase as any).from("article_tags").delete().eq("article_id", data.id);
    await (supabase as any)
      .from("article_tags")
      .insert(parsed.data.tagIds.map((tagId) => ({ article_id: data.id, tag_id: tagId })));
  }

  revalidateTag("articles");
  revalidatePath("/");
  revalidatePath(`/articles/${parsed.data.slug}`);
  return { ok: true, message: "Article saved.", id: data.id };
}

export async function deleteArticleAction(articleId: string) {
  await requireAdmin("articles.delete");
  const supabase = createSupabaseAdminClient();
  if (!supabase) return { ok: false, message: "Supabase service role is not configured." };

  const { error } = await (supabase as any).from("articles").delete().eq("id", articleId);
  if (error) return { ok: false, message: error.message };

  revalidateTag("articles");
  revalidatePath("/");
  return { ok: true, message: "Article deleted." };
}
