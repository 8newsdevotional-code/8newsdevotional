import { unstable_cache as cache } from "next/cache";
import { articles as fallbackArticles, categories, tags } from "@/lib/sample-data";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { Article, ArticleCategory, Category, Tag } from "@/types";

type ArticleQuery = {
  limit?: number;
  category?: ArticleCategory;
  featured?: boolean;
  breaking?: boolean;
  trending?: boolean;
  query?: string;
};

export const getCategories = cache(async () => {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return categories;

  const { data, error } = await (supabase as any).from("categories").select("*").order("sort_order");
  if (error || !data?.length) return categories;

  return (data as any[]).map((row) => ({
    id: row.id,
    name: row.name,
    nameEn: row.name_en,
    slug: row.slug as ArticleCategory,
    description: row.description,
    color: row.color
  }));
}, ["categories"], { revalidate: 300, tags: ["categories"] });

export async function getArticles(options: ArticleQuery = {}) {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return filterFallbackArticles(options);

  let query = supabase
    .from("articles")
    .select(
      "*, categories(*), users(id,email,full_name,avatar_url), article_tags(tags(id,name,slug))"
    )
    .eq("status", "published")
    .order(options.trending ? "trending_score" : "published_at", { ascending: false });

  if (options.category) {
    const category = categories.find((item) => item.slug === options.category);
    if (category) query = query.eq("category_id", category.id);
  }
  if (options.featured !== undefined) query = query.eq("featured", options.featured);
  if (options.breaking !== undefined) query = query.eq("breaking", options.breaking);
  if (options.query) query = query.textSearch("search_vector", options.query, { type: "websearch" });
  if (options.limit) query = query.limit(options.limit);

  const { data, error } = await query;
  if (error || !data?.length) return filterFallbackArticles(options);

  return (data as any[]).map(mapArticleRow);
}

export async function getArticleBySlug(slug: string) {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return fallbackArticles.find((article) => article.slug === slug) ?? null;

  const { data, error } = await supabase
    .from("articles")
    .select("*, categories(*), users(id,email,full_name,avatar_url), article_tags(tags(id,name,slug))")
    .eq("slug", slug)
    .maybeSingle();

  if (error || !data) return fallbackArticles.find((article) => article.slug === slug) ?? null;
  return mapArticleRow(data);
}

export async function getRelatedArticles(article: Article, limit = 3) {
  const allArticles = await getArticles({ category: article.category.slug, limit: limit + 1 });
  return allArticles.filter((item) => item.id !== article.id).slice(0, limit);
}

export async function getAdjacentArticles(slug: string) {
  const allArticles = await getArticles();
  const index = allArticles.findIndex((article) => article.slug === slug);
  return {
    previous: index > 0 ? allArticles[index - 1] : null,
    next: index >= 0 && index < allArticles.length - 1 ? allArticles[index + 1] : null
  };
}

function filterFallbackArticles(options: ArticleQuery) {
  let result = [...fallbackArticles].filter((article) => article.status === "published");
  if (options.category) result = result.filter((article) => article.category.slug === options.category);
  if (options.featured !== undefined) result = result.filter((article) => article.featured === options.featured);
  if (options.breaking !== undefined) result = result.filter((article) => article.breaking === options.breaking);
  if (options.trending) result.sort((a, b) => b.trendingScore - a.trendingScore);
  if (options.query) {
    const query = options.query.toLowerCase();
    result = result.filter((article) =>
      [article.title, article.excerpt, article.category.name, ...article.tags.map((tag) => tag.name)]
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }
  return result.slice(0, options.limit ?? result.length);
}

function mapArticleRow(row: any): Article {
  const categoryRow = row.categories;
  const category: Category =
    categories.find((item) => item.id === row.category_id) ?? {
      id: categoryRow?.id ?? row.category_id,
      name: categoryRow?.name ?? "ఆలయ వార్తలు",
      nameEn: categoryRow?.name_en ?? "Temple News",
      slug: (categoryRow?.slug ?? "temple-news") as ArticleCategory,
      description: categoryRow?.description ?? "",
      color: categoryRow?.color ?? "#f47c20"
    };

  const articleTags: Tag[] =
    row.article_tags?.map((item: any) => item.tags).filter(Boolean) ??
    tags.filter((tag) => row.tag_slugs?.includes(tag.slug));

  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    subtitle: row.subtitle ?? undefined,
    excerpt: row.excerpt,
    content: Array.isArray(row.content) ? row.content : [String(row.content ?? "")],
    heroImage: row.hero_image_url,
    imageAlt: row.image_alt,
    category,
    tags: articleTags,
    author: {
      id: row.users?.id ?? row.author_id,
      name: row.users?.full_name ?? "8 NEWS భక్తి డెస్క్",
      role: "Editorial"
    },
    status: row.status,
    publishedAt: row.published_at ?? row.updated_at,
    updatedAt: row.updated_at,
    readingTime: row.reading_time,
    featured: row.featured,
    breaking: row.breaking,
    trendingScore: row.trending_score,
    seoTitle: row.seo_title ?? undefined,
    seoDescription: row.seo_description ?? undefined
  };
}
