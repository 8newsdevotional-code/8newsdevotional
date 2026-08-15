import { ArticleListItem } from "@/components/article/article-card";
import { Card } from "@/components/ui/card";
import { SectionHeader } from "@/components/home/section-header";
import type { Article } from "@/types";

export function TopHeadlines({ articles }: { articles: Article[] }) {
  return (
    <section className="container py-10">
      <SectionHeader eyebrow="Top Headlines" title="ప్రధాన భక్తి వార్తలు" href="/temple-news" />
      <Card className="grid gap-2 p-3 md:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <ArticleListItem key={article.id} article={article} />
        ))}
      </Card>
    </section>
  );
}
