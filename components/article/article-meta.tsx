import { CalendarDays, Clock, UserRound } from "lucide-react";
import { formatDateTime } from "@/lib/utils";
import type { Article } from "@/types";

export function ArticleMeta({ article }: { article: Article }) {
  return (
    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
      <span className="flex items-center gap-2">
        <UserRound className="h-4 w-4" />
        {article.author.name}
      </span>
      <span className="flex items-center gap-2">
        <CalendarDays className="h-4 w-4" />
        ప్రచురణ: {formatDateTime(article.publishedAt)}
      </span>
      <span>నవీకరణ: {formatDateTime(article.updatedAt)}</span>
      <span className="flex items-center gap-2">
        <Clock className="h-4 w-4" />
        {article.readingTime} నిమి
      </span>
    </div>
  );
}
