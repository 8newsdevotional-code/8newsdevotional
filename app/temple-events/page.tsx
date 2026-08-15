import { CategoryLanding } from "@/components/article/category-landing";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "ఆలయ ఈవెంట్లు | 8 NEWS Devotional",
  description: "ప్రత్యేక సేవలు, హోమాలు, ఉత్సవాలు, సాంస్కృతిక కార్యక్రమాల వివరాలు."
});

export default function TempleEventsPage() {
  return (
    <CategoryLanding
      slug="temple-events"
      title="ఆలయ ఈవెంట్లు"
      titleEn="Temple Events"
      description="ప్రత్యేక పూజలు, సేవా కార్యక్రమాలు, హోమాలు, వార్షికోత్సవాలు, సాంస్కృతిక వేడుకల వివరాలు."
    />
  );
}
