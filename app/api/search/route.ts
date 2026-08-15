import { NextRequest, NextResponse } from "next/server";
import { rateLimit } from "@/lib/security/rate-limit";
import { searchContent } from "@/services/search.service";
import type { ArticleCategory } from "@/types";

export async function GET(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for") ?? "local";
  const limit = rateLimit(`search:${ip}`, 60, 60_000);
  if (!limit.allowed) return NextResponse.json({ error: "Too many requests" }, { status: 429 });

  const params = request.nextUrl.searchParams;
  const results = await searchContent({
    query: params.get("q") ?? undefined,
    category: (params.get("category") ?? undefined) as ArticleCategory | undefined,
    temple: params.get("temple") ?? undefined,
    festival: params.get("festival") ?? undefined
  });
  return NextResponse.json({ results });
}
