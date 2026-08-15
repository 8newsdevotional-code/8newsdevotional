import { ArticleCard } from "@/components/article/article-card";
import { AdSlot } from "@/components/home/ad-slot";
import { SectionHeader } from "@/components/home/section-header";
import { Badge } from "@/components/ui/badge";
import { categories } from "@/lib/sample-data";
import { getArticles } from "@/services/articles.service";
import type { ArticleCategory } from "@/types";

export async function CategoryLanding({
  slug,
  title,
  titleEn,
  description
}: {
  slug: ArticleCategory;
  title: string;
  titleEn: string;
  description: string;
}) {
  const [categoryArticles, trending] = await Promise.all([
    getArticles({ category: slug, limit: 12 }),
    getArticles({ trending: true, limit: 4 })
  ]);
  const category = categories.find((item) => item.slug === slug);
  const articles = categoryArticles.length ? categoryArticles : trending;

  return (
    <>
      <section className="section-band">
        <div className="container py-10">
          <Badge style={{ backgroundColor: category?.color ?? "#f47c20" }} className="mb-4">
            {titleEn}
          </Badge>
          <h1 className="font-display text-4xl font-black leading-tight md:text-5xl">{title}</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-muted-foreground">{description}</p>
        </div>
      </section>
      <section className="container grid gap-8 py-10 lg:grid-cols-[1fr_320px]">
        <div>
          <SectionHeader title={categoryArticles.length ? "తాజా కథనాలు" : "ఎడిటోరియల్ ఎంపికలు"} />
          <div className="grid gap-5 md:grid-cols-2">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
        <aside className="space-y-5">
          <AdSlot placement="sidebar" className="min-h-72" />
          <div className="rounded-lg border bg-card p-5 shadow-soft">
            <h2 className="font-display text-xl font-bold">విభాగ దృష్టి</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              ఈ విభాగంలోని కథనాలు అధికారిక సమాచారం, ఎడిటోరియల్ ధృవీకరణ, భక్తుల ఉపయోగకర అవసరాల ఆధారంగా నిర్వహించబడతాయి.
            </p>
          </div>
        </aside>
      </section>
    </>
  );
}
