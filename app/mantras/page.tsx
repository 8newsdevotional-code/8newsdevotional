import { CategoryLanding } from "@/components/article/category-landing";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "మంత్రాలు | 8 NEWS Devotional",
  description: "మంత్ర జపం, భావం, ఆచరణ, భక్తి సాధనకు తెలుగు మార్గదర్శకాలు."
});

export default function MantrasPage() {
  return (
    <CategoryLanding
      slug="mantras"
      title="మంత్రాలు"
      titleEn="Mantras"
      description="మంత్రాల అర్థం, జపంలో పాటించాల్సిన శ్రద్ధ, గురు సంప్రదాయం, ఆచరణలో వినయం."
    />
  );
}
