import { Flame } from "lucide-react";
import { ArticleListItem } from "@/components/article/article-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Article } from "@/types";

export function TrendingArticles({ articles }: { articles: Article[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <Flame className="h-5 w-5 text-primary" />
          ట్రెండింగ్
        </CardTitle>
      </CardHeader>
      <CardContent className="grid gap-2">
        {articles.map((article) => (
          <ArticleListItem key={article.id} article={article} />
        ))}
      </CardContent>
    </Card>
  );
}
