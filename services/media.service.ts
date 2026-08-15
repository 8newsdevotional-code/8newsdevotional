import { galleryItems, temples, videos } from "@/lib/sample-data";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { GalleryItem, Temple, VideoAsset } from "@/types";

export async function getFeaturedTemples(): Promise<Temple[]> {
  return temples;
}

export async function getGalleryItems(type?: "photo" | "video"): Promise<GalleryItem[]> {
  return type ? galleryItems.filter((item) => item.type === type) : galleryItems;
}

export async function getVideos(options: { featured?: boolean } = {}): Promise<VideoAsset[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return filterVideos(options);

  let query = supabase.from("videos").select("*").order("created_at", { ascending: false });
  if (options.featured !== undefined) query = query.eq("featured", options.featured);
  const { data, error } = await query.limit(8);

  if (error || !data?.length) return filterVideos(options);

  return data.map((row: any) => ({
    id: row.id,
    title: row.title,
    description: row.description ?? undefined,
    source: row.source,
    videoUrl: row.video_url,
    thumbnailUrl: row.thumbnail_url ?? undefined,
    featured: row.featured,
    createdAt: row.created_at
  }));
}

function filterVideos(options: { featured?: boolean }) {
  return options.featured === undefined ? videos : videos.filter((video) => video.featured === options.featured);
}
