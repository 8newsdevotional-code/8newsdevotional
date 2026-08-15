import { LiveVideos } from "@/components/home/live-videos";
import { createMetadata } from "@/lib/seo/metadata";
import { getVideos } from "@/services/media.service";

export const metadata = createMetadata({
  title: "ఆలయ వీడియోలు | 8 NEWS Devotional",
  description: "ఆలయ వీడియో కథనాలు, పూజా మార్గదర్శకాలు, ప్రత్యక్ష దర్శనం."
});

export default async function TempleVideosPage() {
  const videos = await getVideos();
  return <LiveVideos videos={videos} />;
}
