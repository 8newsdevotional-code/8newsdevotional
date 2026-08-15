export type ArticleStatus = "draft" | "scheduled" | "published" | "archived";

export type ArticleCategory =
  | "temple-news"
  | "daily-darshan"
  | "festivals"
  | "panchangam"
  | "spiritual-news"
  | "slokas"
  | "mantras"
  | "bhajans"
  | "devotional-songs"
  | "temple-history"
  | "temple-events"
  | "temple-timings"
  | "temple-videos"
  | "photo-gallery"
  | "live-darshan";

export interface Category {
  id: string;
  name: string;
  nameEn: string;
  slug: ArticleCategory;
  description: string;
  color: string;
}

export interface Tag {
  id: string;
  name: string;
  slug: string;
}

export interface Author {
  id: string;
  name: string;
  role: string;
  avatarUrl?: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  excerpt: string;
  content: string[];
  heroImage: string;
  imageAlt: string;
  category: Category;
  tags: Tag[];
  author: Author;
  status: ArticleStatus;
  publishedAt: string;
  updatedAt: string;
  readingTime: number;
  featured: boolean;
  breaking: boolean;
  trendingScore: number;
  seoTitle?: string;
  seoDescription?: string;
}

export interface Temple {
  id: string;
  name: string;
  location: string;
  deity: string;
  image: string;
  description: string;
  timings: string;
  liveUrl?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  type: "photo" | "video";
  image: string;
  href: string;
}

export interface Panchangam {
  date: string;
  tithi: string;
  nakshatram: string;
  yoga: string;
  karana: string;
  sunrise: string;
  sunset: string;
  rahukalam: string;
  yamagandam: string;
  festivals: string[];
}
