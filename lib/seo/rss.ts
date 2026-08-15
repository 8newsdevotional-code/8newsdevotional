import type { Article } from "@/types";
import { siteConfig } from "@/config/site";
import { absoluteUrl } from "@/lib/utils";

export function createRssFeed(articles: Article[]) {
  const items = articles
    .map(
      (article) => `
        <item>
          <title><![CDATA[${article.title}]]></title>
          <link>${absoluteUrl(`/articles/${article.slug}`)}</link>
          <guid>${absoluteUrl(`/articles/${article.slug}`)}</guid>
          <pubDate>${new Date(article.publishedAt).toUTCString()}</pubDate>
          <description><![CDATA[${article.excerpt}]]></description>
          <category><![CDATA[${article.category.name}]]></category>
        </item>`
    )
    .join("");

  return `<?xml version="1.0" encoding="UTF-8" ?>
  <rss version="2.0">
    <channel>
      <title>${siteConfig.name}</title>
      <link>${siteConfig.url}</link>
      <description>${siteConfig.description}</description>
      <language>te-IN</language>
      <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
      ${items}
    </channel>
  </rss>`;
}
