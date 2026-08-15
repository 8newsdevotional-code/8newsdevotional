import { ArticleListItem } from "@/components/article/article-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Article } from "@/types";

export function EditorsPicks({ articles }: { articles: Article[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>ఎడిటర్ ఎంపికలు</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-2">
        {articles.map((article) => (
          <ArticleListItem key={article.id} article={article} />
        ))}
      </CardContent>
    </Card>
  );
}
