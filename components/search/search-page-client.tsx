"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import * as React from "react";
import { Search } from "lucide-react";
import { useInstantSearch } from "@/hooks/use-instant-search";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import type { Category } from "@/types";

export function SearchPageClient({ categories }: { categories: Category[] }) {
  const searchParams = useSearchParams();
  const [query, setQuery] = React.useState(searchParams.get("q") ?? "");
  const [category, setCategory] = React.useState("");
  const [temple, setTemple] = React.useState("");
  const [festival, setFestival] = React.useState("");
  const { data, isFetching } = useInstantSearch({ query, category: category as any, temple, festival });

  const results = data?.results ?? [];

  return (
    <div className="container py-10">
      <div className="mb-8 max-w-3xl">
        <p className="mb-2 text-sm font-bold uppercase text-primary">Instant Search</p>
        <h1 className="font-display text-4xl font-black">వార్తలు వెతకండి</h1>
        <p className="mt-3 text-muted-foreground">ఆలయ పేరు, పండుగ, విభాగం, ట్యాగ్ ఆధారంగా వెంటనే ఫలితాలు పొందండి.</p>
      </div>
      <div className="grid gap-3 rounded-lg border bg-card p-4 shadow-soft md:grid-cols-[1fr_220px_180px_180px]">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="కీవర్డ్" className="pl-9" />
        </div>
        <Select value={category} onChange={(event) => setCategory(event.target.value)}>
          <option value="">అన్ని విభాగాలు</option>
          {categories.map((item) => (
            <option key={item.id} value={item.slug}>
              {item.name}
            </option>
          ))}
        </Select>
        <Input value={temple} onChange={(event) => setTemple(event.target.value)} placeholder="ఆలయం" />
        <Input value={festival} onChange={(event) => setFestival(event.target.value)} placeholder="పండుగ" />
      </div>
      <div className="mt-8 grid gap-4">
        {isFetching ? <p className="text-sm text-muted-foreground">ఫలితాలు లోడ్ అవుతున్నాయి...</p> : null}
        {results.map((article) => (
          <Link key={article.id} href={`/articles/${article.slug}`} className="rounded-lg border bg-card p-4 shadow-soft hover:border-primary/60">
            <p className="text-sm font-semibold text-primary">{article.category.name}</p>
            <h2 className="mt-1 font-display text-2xl font-bold">{article.title}</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{article.excerpt}</p>
          </Link>
        ))}
        {!isFetching && !results.length ? (
          <div className="rounded-lg border bg-card p-8 text-center">
            <h2 className="font-display text-2xl font-bold">ఫలితాలు కనిపించలేదు</h2>
            <p className="mt-2 text-muted-foreground">వేరే పదం, విభాగం లేదా ఆలయ పేరుతో ప్రయత్నించండి.</p>
            <Button className="mt-4" onClick={() => setQuery("")}>
              సెర్చ్ క్లియర్ చేయండి
            </Button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
