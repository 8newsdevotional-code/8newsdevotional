import { TempleTimings } from "@/components/home/temple-timings";
import { createMetadata } from "@/lib/seo/metadata";
import { getFeaturedTemples } from "@/services/media.service";

export const metadata = createMetadata({
  title: "ఆలయ సమయాలు | 8 NEWS Devotional",
  description: "ప్రసిద్ధ ఆలయాల దర్శనం, సేవలు, పూజ సమయాల సమగ్ర సమాచారం."
});

export default async function TempleTimingsPage() {
  const temples = await getFeaturedTemples();
  return (
    <section className="container py-12">
      <TempleTimings temples={temples} />
    </section>
  );
}
