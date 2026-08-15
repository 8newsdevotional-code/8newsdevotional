import { CategoryLanding } from "@/components/article/category-landing";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "ఆధ్యాత్మిక వార్తలు | 8 NEWS Devotional",
  description: "ఆధ్యాత్మిక జీవనం, ప్రవచనాలు, సేవా కార్యక్రమాలు, ధార్మిక చర్చల తాజా కథనాలు."
});

export default function SpiritualNewsPage() {
  return (
    <CategoryLanding
      slug="spiritual-news"
      title="ఆధ్యాత్మిక వార్తలు"
      titleEn="Spiritual News"
      description="ప్రవచనాలు, ఆధ్యాత్మిక సాధన, సేవా కార్యక్రమాలు, సమాజానికి ఉపయోగపడే ధార్మిక ఆలోచనలు."
    />
  );
}
