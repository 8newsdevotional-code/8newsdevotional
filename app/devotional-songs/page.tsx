import { CategoryLanding } from "@/components/article/category-landing";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "భక్తి పాటలు | 8 NEWS Devotional",
  description: "భక్తి పాటలు, కీర్తనలు, సుప్రభాతం, సంగీత సాధనపై తెలుగు కథనాలు."
});

export default function DevotionalSongsPage() {
  return (
    <CategoryLanding
      slug="devotional-songs"
      title="భక్తి పాటలు"
      titleEn="Devotional Songs"
      description="కీర్తనలు, సుప్రభాతం, నామసంకీర్తనం, భక్తి సంగీతాన్ని కుటుంబంతో అనుభవించే మార్గాలు."
    />
  );
}
