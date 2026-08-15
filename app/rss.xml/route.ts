import { getArticles } from "@/services/articles.service";
import { createRssFeed } from "@/lib/seo/rss";

export const revalidate = 300;

export async function GET() {
  const articles = await getArticles({ limit: 40 });
  return new Response(createRssFeed(articles), {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "s-maxage=300, stale-while-revalidate=600"
    }
  });
}
