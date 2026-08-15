import { ArticleCard } from "@/components/article/article-card";
import { SectionHeader } from "@/components/home/section-header";
import type { Article } from "@/types";

export function LatestArticles({ articles }: { articles: Article[] }) {
  return (
    <section className="container py-10">
      <SectionHeader
        eyebrow="Latest"
        title="తాజా కథనాలు"
        description="ఆలయాలు, పండుగలు, పంచాంగం, భక్తి సంగీతం, ఆధ్యాత్మిక జీవనంపై తాజా ఎడిటోరియల్ కవరేజ్."
      />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {articles.map((article, index) => (
          <ArticleCard key={article.id} article={article} priority={index < 2} />
        ))}
      </div>
    </section>
  );
}
