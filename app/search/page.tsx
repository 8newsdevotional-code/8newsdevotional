import { Suspense } from "react";
import { SearchPageClient } from "@/components/search/search-page-client";
import { createMetadata } from "@/lib/seo/metadata";
import { getCategories } from "@/services/articles.service";

export const metadata = createMetadata({
  title: "సెర్చ్ | 8 NEWS Devotional",
  description: "తెలుగు భక్తి వార్తలు, ఆలయాలు, పండుగలు, పంచాంగం కోసం వేగవంతమైన సెర్చ్."
});

export default async function SearchPage() {
  const categories = await getCategories();
  return (
    <Suspense fallback={<div className="container py-10">లోడ్ అవుతోంది...</div>}>
      <SearchPageClient categories={categories} />
    </Suspense>
  );
}
