"use client";

import Link from "next/link";
import { Search, X } from "lucide-react";
import * as React from "react";
import { useInstantSearch } from "@/hooks/use-instant-search";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function SearchCommand() {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const { data, isFetching } = useInstantSearch({ query });

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <Button variant="ghost" size="icon" onClick={() => setOpen(true)} aria-label="Search">
        <Search className="h-5 w-5" />
      </Button>
      {open ? (
        <div className="fixed inset-0 z-[90] bg-background/80 p-4 backdrop-blur" role="dialog" aria-modal="true">
          <div className="mx-auto mt-12 max-w-2xl rounded-lg border bg-card shadow-lift">
            <div className="flex items-center gap-2 border-b p-3">
              <Search className="h-5 w-5 text-muted-foreground" />
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                autoFocus
                placeholder="వార్తలు, ఆలయం, పండుగ కోసం వెతకండి"
                className="border-0 focus-visible:ring-0"
              />
              <Button variant="ghost" size="icon" onClick={() => setOpen(false)} aria-label="Close search">
                <X className="h-5 w-5" />
              </Button>
            </div>
            <div className="max-h-[60vh] overflow-y-auto p-3">
              {isFetching ? <p className="p-4 text-sm text-muted-foreground">వెతుకుతోంది...</p> : null}
              {data?.results?.length ? (
                <div className="grid gap-2">
                  {data.results.slice(0, 8).map((article) => (
                    <Link
                      key={article.id}
                      href={`/articles/${article.slug}`}
                      className="rounded-md p-3 transition-colors hover:bg-muted"
                      onClick={() => setOpen(false)}
                    >
                      <span className="block font-semibold">{article.title}</span>
                      <span className="line-clamp-2 text-sm text-muted-foreground">{article.excerpt}</span>
                    </Link>
                  ))}
                </div>
              ) : query.length > 1 && !isFetching ? (
                <p className="p-4 text-sm text-muted-foreground">ఫలితాలు లేవు. విభాగం లేదా ఆలయ పేరుతో మళ్లీ ప్రయత్నించండి.</p>
              ) : (
                <div className="grid gap-2 p-4 text-sm text-muted-foreground">
                  <span>ఉదాహరణలు: తిరుమల, వరలక్ష్మీ వ్రతం, పంచాంగం, లైవ్ దర్శనం</span>
                </div>
              )}
              <div className="border-t p-3">
                <Button asChild variant="secondary" className="w-full">
                  <Link href={`/search?q=${encodeURIComponent(query)}`} onClick={() => setOpen(false)}>
                    పూర్తి సెర్చ్ పేజీకి వెళ్లండి
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
