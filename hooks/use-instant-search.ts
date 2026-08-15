"use client";

import { useQuery } from "@tanstack/react-query";
import { useDebounce } from "@/hooks/use-debounce";
import type { Article, ArticleCategory } from "@/types";

export function useInstantSearch(params: {
  query: string;
  category?: ArticleCategory | "";
  temple?: string;
  festival?: string;
}) {
  const debouncedQuery = useDebounce(params.query, 220);

  return useQuery({
    queryKey: ["instant-search", debouncedQuery, params.category, params.temple, params.festival],
    queryFn: async () => {
      const searchParams = new URLSearchParams();
      if (debouncedQuery) searchParams.set("q", debouncedQuery);
      if (params.category) searchParams.set("category", params.category);
      if (params.temple) searchParams.set("temple", params.temple);
      if (params.festival) searchParams.set("festival", params.festival);
      const response = await fetch(`/api/search?${searchParams.toString()}`);
      if (!response.ok) throw new Error("Search failed");
      return (await response.json()) as { results: Article[] };
    },
    enabled: debouncedQuery.length > 1 || Boolean(params.category || params.temple || params.festival),
    staleTime: 30_000
  });
}
