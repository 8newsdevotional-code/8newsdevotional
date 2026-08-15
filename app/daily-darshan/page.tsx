import { CategoryLanding } from "@/components/article/category-landing";
import { DailyDarshan } from "@/components/home/daily-darshan";
import { createMetadata } from "@/lib/seo/metadata";
import { getFeaturedTemples } from "@/services/media.service";

export const metadata = createMetadata({
  title: "నిత్య దర్శనం | 8 NEWS Devotional",
  description: "రోజువారీ ఆలయ దర్శనం, అలంకరణ ఫోటోలు, దర్శన సమయాలు."
});

export default async function DailyDarshanPage() {
  const temples = await getFeaturedTemples();
  return (
    <>
      <DailyDarshan temples={temples} />
      <CategoryLanding
        slug="daily-darshan"
        title="నిత్య దర్శనం"
        titleEn="Daily Darshan"
        description="ప్రతి రోజు ఆలయ అలంకరణలు, ప్రత్యేక సేవలు, భక్తులకు ఉపయోగకరమైన దర్శన సూచనలు."
      />
    </>
  );
}
