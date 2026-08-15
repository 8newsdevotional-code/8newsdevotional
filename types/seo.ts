export interface SeoRecord {
  path: string;
  title: string;
  description: string;
  canonicalUrl?: string;
  imageUrl?: string;
  noIndex?: boolean;
}
