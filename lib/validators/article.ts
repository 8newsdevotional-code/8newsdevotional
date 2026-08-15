import { z } from "zod";

export const articleSchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string().min(8, "శీర్షిక కనీసం 8 అక్షరాలు ఉండాలి"),
  subtitle: z.string().max(180).optional(),
  slug: z.string().min(3),
  excerpt: z.string().min(40).max(320),
  content: z.string().min(120),
  categoryId: z.string().uuid(),
  tagIds: z.array(z.string().uuid()).default([]),
  heroImageUrl: z.string().url(),
  imageAlt: z.string().min(6),
  status: z.enum(["draft", "scheduled", "published", "archived"]),
  publishedAt: z.string().datetime().optional(),
  featured: z.coerce.boolean().default(false),
  breaking: z.coerce.boolean().default(false),
  seoTitle: z.string().max(70).optional(),
  seoDescription: z.string().max(165).optional()
});

export type ArticleFormInput = z.infer<typeof articleSchema>;
