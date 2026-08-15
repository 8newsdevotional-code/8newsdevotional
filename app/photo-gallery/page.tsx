import { GalleryPreview } from "@/components/home/gallery-preview";
import { createMetadata } from "@/lib/seo/metadata";
import { getGalleryItems } from "@/services/media.service";

export const metadata = createMetadata({
  title: "ఫోటో గ్యాలరీ | 8 NEWS Devotional",
  description: "ఆలయ అలంకరణలు, పండుగ దృశ్యాలు, భక్తి ఫోటో కథనాల గ్యాలరీ."
});

export default async function PhotoGalleryPage() {
  const items = await getGalleryItems();
  return <GalleryPreview items={items} />;
}
