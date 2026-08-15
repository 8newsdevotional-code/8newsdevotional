import { CategoryLanding } from "@/components/article/category-landing";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "ఆలయ చరిత్ర | 8 NEWS Devotional",
  description: "క్షేత్ర పురాణాలు, ఆలయ శిల్పకళ, చరిత్ర, సంప్రదాయాల తెలుగు కథనాలు."
});

export default function TempleHistoryPage() {
  return (
    <CategoryLanding
      slug="temple-history"
      title="ఆలయ చరిత్ర"
      titleEn="Temple History"
      description="క్షేత్ర పురాణం, శిల్పకళ, చారిత్రక ఆధారాలు, భక్తి సంప్రదాయాలపై లోతైన కథనాలు."
    />
  );
}
