import { getArticles } from "@/services/articles.service";
import { siteConfig } from "@/config/site";

export const revalidate = 900;

export async function GET() {
  const articles = await getArticles({ limit: 100 });
  const urls = articles
    .map(
      (article) => `
        <url>
          <loc>${siteConfig.url}/articles/${article.slug}</loc>
          <image:image>
            <image:loc>${article.heroImage}</image:loc>
            <image:title><![CDATA[${article.title}]]></image:title>
            <image:caption><![CDATA[${article.imageAlt}]]></image:caption>
          </image:image>
        </url>`
    )
    .join("");

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
      xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
      ${urls}
    </urlset>`,
    {
      headers: {
        "Content-Type": "application/xml; charset=utf-8"
      }
    }
  );
}
