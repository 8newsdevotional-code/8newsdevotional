import Image from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { formatTeluguDate } from "@/lib/utils";
import type { Article } from "@/types";

export function ArticleCard({ article, priority = false }: { article: Article; priority?: boolean }) {
  return (
    <Card className="group overflow-hidden">
      <Link href={`/articles/${article.slug}`} className="block">
        <div className="relative aspect-[16/10] overflow-hidden bg-muted">
          <Image
            src={article.heroImage}
            alt={article.imageAlt}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute left-3 top-3 flex gap-2">
            <Badge style={{ backgroundColor: article.category.color }}>{article.category.name}</Badge>
            {article.breaking ? <Badge variant="accent">బ్రేకింగ్</Badge> : null}
          </div>
        </div>
        <div className="space-y-3 p-4">
          <h3 className="headline-link line-clamp-2 font-display text-xl font-bold leading-snug">{article.title}</h3>
          <p className="line-clamp-2 text-sm leading-6 text-muted-foreground">{article.excerpt}</p>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span>{formatTeluguDate(article.publishedAt)}</span>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {article.readingTime} నిమి
            </span>
          </div>
        </div>
      </Link>
    </Card>
  );
}

export function ArticleListItem({ article }: { article: Article }) {
  return (
    <Link href={`/articles/${article.slug}`} className="group grid grid-cols-[96px_1fr] gap-3 rounded-lg p-2 hover:bg-muted">
      <div className="relative aspect-square overflow-hidden rounded-md bg-muted">
        <Image src={article.heroImage} alt={article.imageAlt} fill sizes="96px" className="object-cover" />
      </div>
      <div className="min-w-0">
        <Badge variant="muted" className="mb-1">
          {article.category.name}
        </Badge>
        <h3 className="headline-link line-clamp-2 font-semibold leading-snug">{article.title}</h3>
        <p className="mt-1 text-xs text-muted-foreground">{formatTeluguDate(article.publishedAt)}</p>
      </div>
    </Link>
  );
}
