import { CategoryLanding } from "@/components/article/category-landing";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "ఆలయ వార్తలు | 8 NEWS Devotional",
  description: "తెలుగు ఆలయ వార్తలు, దర్శన మార్గదర్శకాలు, సేవలు, అధికారిక దేవస్థానం అప్‌డేట్లు."
});

export default function TempleNewsPage() {
  return (
    <CategoryLanding
      slug="temple-news"
      title="ఆలయ వార్తలు"
      titleEn="Temple News"
      description="ప్రధాన ఆలయాల దర్శన మార్గదర్శకాలు, సేవలు, ప్రసాదం, భక్తుల సౌకర్యాలు, నిర్వహణ అప్‌డేట్లు."
    />
  );
}
