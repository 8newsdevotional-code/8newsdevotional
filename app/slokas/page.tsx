import { CategoryLanding } from "@/components/article/category-landing";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "శ్లోకాలు | 8 NEWS Devotional",
  description: "తెలుగు అర్థాలతో శ్లోకాలు, పారాయణ పద్ధతి, రోజువారీ పఠన సూచనలు."
});

export default function SlokasPage() {
  return (
    <CategoryLanding
      slug="slokas"
      title="శ్లోకాలు"
      titleEn="Slokas"
      description="ప్రతిరోజూ పఠించదగిన శ్లోకాలు, వాటి భావం, కుటుంబ పారాయణానికి సరళమైన మార్గదర్శకాలు."
    />
  );
}
