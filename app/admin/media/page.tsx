import { MediaUploader } from "@/components/admin/media-uploader";
import { GalleryPreview } from "@/components/home/gallery-preview";
import { getGalleryItems } from "@/services/media.service";

export default async function AdminMediaPage() {
  const items = await getGalleryItems();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-black">Media Library</h1>
        <p className="text-sm text-muted-foreground">Upload images and videos to Supabase Storage with image crop, compression, and WebP conversion.</p>
      </div>
      <MediaUploader />
      <GalleryPreview items={items} />
    </div>
  );
}
