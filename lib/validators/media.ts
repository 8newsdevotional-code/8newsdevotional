import { z } from "zod";

export const mediaUploadSchema = z.object({
  title: z.string().min(3).max(120),
  altText: z.string().min(3).max(180).optional(),
  bucket: z.enum(["media", "videos", "brand"]).default("media")
});
