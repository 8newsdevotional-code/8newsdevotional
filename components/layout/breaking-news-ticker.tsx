import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import type { Article } from "@/types";

export function BreakingNewsTicker({ articles }: { articles: Article[] }) {
  const items = articles.length ? articles : [];
  if (!items.length) return null;

  const duplicated = [...items, ...items];

  return (
    <div className="border-b bg-temple-900 text-white">
      <div className="container flex h-11 items-center gap-3 overflow-hidden">
        <Badge variant="accent" className="shrink-0">
          బ్రేకింగ్
        </Badge>
        <div className="relative min-w-0 flex-1 overflow-hidden">
          <div className="flex w-max animate-ticker items-center gap-8 hover:[animation-play-state:paused]">
            {duplicated.map((article, index) => (
              <Link
                key={`${article.id}-${index}`}
                href={`/articles/${article.slug}`}
                className="whitespace-nowrap text-sm font-medium text-white/92 hover:text-white"
              >
                {article.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
