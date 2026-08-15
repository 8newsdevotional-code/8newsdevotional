import { getArticles } from "@/services/articles.service";
import type { ArticleCategory } from "@/types";

export async function searchContent(params: {
  query?: string;
  category?: ArticleCategory;
  temple?: string;
  festival?: string;
}) {
  const articles = await getArticles({ query: params.query, category: params.category, limit: 18 });
  const normalizedTemple = params.temple?.toLowerCase();
  const normalizedFestival = params.festival?.toLowerCase();

  return articles.filter((article) => {
    const text = `${article.title} ${article.excerpt} ${article.tags.map((tag) => tag.name).join(" ")}`.toLowerCase();
    if (normalizedTemple && !text.includes(normalizedTemple)) return false;
    if (normalizedFestival && !text.includes(normalizedFestival)) return false;
    return true;
  });
}
