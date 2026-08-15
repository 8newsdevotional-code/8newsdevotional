import { ArticleCard } from "@/components/article/article-card";
import { SectionHeader } from "@/components/home/section-header";
import type { Article } from "@/types";

export function RelatedArticles({ articles }: { articles: Article[] }) {
  if (!articles.length) return null;

  return (
    <section className="py-8">
      <SectionHeader title="సంబంధిత కథనాలు" />
      <div className="grid gap-5 md:grid-cols-3">
        {articles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </section>
  );
}
