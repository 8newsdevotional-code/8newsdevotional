import Link from "next/link";
import { DashboardCards } from "@/components/admin/dashboard-cards";
import { ArticleListItem } from "@/components/article/article-card";
import { Button } from "@/components/ui/button";
import { getArticles } from "@/services/articles.service";
import { getDashboardMetrics } from "@/services/analytics.service";

export default async function AdminDashboardPage() {
  const [metrics, articles] = await Promise.all([getDashboardMetrics(), getArticles({ limit: 5 })]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="font-display text-3xl font-black">Dashboard</h1>
          <p className="text-sm text-muted-foreground">Editorial analytics, content velocity, and live devotional coverage.</p>
        </div>
        <Button asChild>
          <Link href="/admin/articles/new">Add Article</Link>
        </Button>
      </div>
      <DashboardCards metrics={metrics} />
      <section className="rounded-lg border bg-card p-4 shadow-soft">
        <h2 className="mb-3 font-display text-xl font-bold">Recent Articles</h2>
        <div className="grid gap-2">
          {articles.map((article) => (
            <ArticleListItem key={article.id} article={article} />
          ))}
        </div>
      </section>
    </div>
  );
}
