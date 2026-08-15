import type { MetadataRoute } from "next";
import { allNavigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { getArticles } from "@/services/articles.service";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getArticles();
  const staticRoutes = allNavigation.map((item) => ({
    url: `${siteConfig.url}${item.href}`,
    lastModified: new Date(),
    changeFrequency: "daily" as const,
    priority: item.href === "/" ? 1 : 0.75
  }));

  return [
    ...staticRoutes,
    ...articles.map((article) => ({
      url: `${siteConfig.url}/articles/${article.slug}`,
      lastModified: new Date(article.updatedAt),
      changeFrequency: "weekly" as const,
      priority: article.featured ? 0.95 : 0.82
    }))
  ];
}
