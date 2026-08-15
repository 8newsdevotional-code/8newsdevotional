import { NextRequest, NextResponse } from "next/server";
import { rateLimit } from "@/lib/security/rate-limit";
import { getArticles } from "@/services/articles.service";
import type { ArticleCategory } from "@/types";

export async function GET(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for") ?? "local";
  const limit = rateLimit(`articles:${ip}`, 120, 60_000);
  if (!limit.allowed) return NextResponse.json({ error: "Too many requests" }, { status: 429 });

  const params = request.nextUrl.searchParams;
  const articles = await getArticles({
    limit: Number(params.get("limit") ?? 20),
    category: (params.get("category") ?? undefined) as ArticleCategory | undefined,
    featured: params.has("featured") ? params.get("featured") === "true" : undefined,
    breaking: params.has("breaking") ? params.get("breaking") === "true" : undefined,
    trending: params.get("trending") === "true",
    query: params.get("q") ?? undefined
  });

  return NextResponse.json({ articles });
}
