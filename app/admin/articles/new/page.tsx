import { ArticleForm } from "@/components/admin/article-form";
import { getCategories } from "@/services/articles.service";

export default async function NewArticlePage() {
  const categories = await getCategories();
  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-3xl font-black">Add Article</h1>
        <p className="text-sm text-muted-foreground">Use Telugu Unicode content, optimized hero media, schema-ready SEO fields, and scheduling.</p>
      </div>
      <ArticleForm categories={categories} />
    </div>
  );
}
