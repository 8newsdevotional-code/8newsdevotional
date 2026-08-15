import Link from "next/link";
import { deleteArticleAction } from "@/actions/articles";
import { DataTable } from "@/components/admin/data-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TableCell, TableRow } from "@/components/ui/table";
import { formatTeluguDate } from "@/lib/utils";
import { getArticles } from "@/services/articles.service";

export default async function AdminArticlesPage() {
  const articles = await getArticles({ limit: 50 });

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-black">Articles</h1>
          <p className="text-sm text-muted-foreground">Create, edit, delete, draft, schedule, feature, and publish articles.</p>
        </div>
        <Button asChild>
          <Link href="/admin/articles/new">Add Article</Link>
        </Button>
      </div>
      <DataTable columns={["Headline", "Category", "Status", "Published", "Actions"]}>
        {articles.map((article) => (
          <TableRow key={article.id}>
            <TableCell className="max-w-lg font-semibold">{article.title}</TableCell>
            <TableCell>{article.category.name}</TableCell>
            <TableCell>
              <Badge variant={article.status === "published" ? "secondary" : "muted"}>{article.status}</Badge>
            </TableCell>
            <TableCell>{formatTeluguDate(article.publishedAt)}</TableCell>
            <TableCell>
              <div className="flex gap-2">
                <Button asChild size="sm" variant="outline">
                  <Link href={`/admin/articles/${article.id}/edit`}>Edit</Link>
                </Button>
                <form
                  action={async () => {
                    "use server";
                    await deleteArticleAction(article.id);
                  }}
                >
                  <Button size="sm" variant="ghost" type="submit">
                    Delete
                  </Button>
                </form>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </DataTable>
    </div>
  );
}
