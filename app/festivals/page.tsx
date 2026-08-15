import { CategoryLanding } from "@/components/article/category-landing";
import { FestivalBanner } from "@/components/home/festival-banner";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "పండుగలు | 8 NEWS Devotional",
  description: "తెలుగు పండుగలు, వ్రతాలు, పూజా విధానం, ఉత్సవాల ఆధ్యాత్మిక వివరణ."
});

export default function FestivalsPage() {
  return (
    <>
      <FestivalBanner />
      <CategoryLanding
        slug="festivals"
        title="పండుగలు"
        titleEn="Festivals"
        description="వ్రతాలు, పూజా విధానం, ఉత్సవాల చరిత్ర, కుటుంబ ఆచరణ, ఆలయ ఏర్పాట్లపై ప్రత్యేక కథనాలు."
      />
    </>
  );
}
