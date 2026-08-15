export interface MediaAsset {
  id: string;
  title: string;
  bucket: string;
  path: string;
  publicUrl: string;
  mimeType: string;
  width?: number;
  height?: number;
  sizeBytes: number;
  altText?: string;
  createdAt: string;
}

export interface VideoAsset {
  id: string;
  title: string;
  description?: string;
  source: "upload" | "youtube" | "live";
  videoUrl: string;
  thumbnailUrl?: string;
  featured: boolean;
  createdAt: string;
}
