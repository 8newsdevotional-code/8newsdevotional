import { CategoryLanding } from "@/components/article/category-landing";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "భజనలు | 8 NEWS Devotional",
  description: "భజన సంప్రదాయం, పాటలు, నామసంకీర్తనం, కుటుంబ భక్తి సంగీత సాధన."
});

export default function BhajansPage() {
  return (
    <CategoryLanding
      slug="bhajans"
      title="భజనలు"
      titleEn="Bhajans"
      description="భజన సంప్రదాయాలు, నామసంకీర్తనం, సంగీత సేవలు, ఇంట్లో భక్తి వాతావరణం ఏర్పరచే పద్ధతులు."
    />
  );
}
