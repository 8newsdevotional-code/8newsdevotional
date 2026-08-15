import { notFound } from "next/navigation";
import { ArticleForm } from "@/components/admin/article-form";
import { getArticles, getCategories } from "@/services/articles.service";

export default async function EditArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [articles, categories] = await Promise.all([getArticles({ limit: 100 }), getCategories()]);
  const article = articles.find((item) => item.id === id);
  if (!article) notFound();

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-3xl font-black">Edit Article</h1>
        <p className="text-sm text-muted-foreground">Update content, scheduling, featured status, breaking ticker, and SEO fields.</p>
      </div>
      <ArticleForm article={article} categories={categories} />
    </div>
  );
}
