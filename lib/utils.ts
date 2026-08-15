import { type ClassValue, clsx } from "clsx";
import { format } from "date-fns";
import { te } from "date-fns/locale";
import { twMerge } from "tailwind-merge";
import { siteConfig } from "@/config/site";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function absoluteUrl(path = "/") {
  if (path.startsWith("http")) return path;
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}

export function formatTeluguDate(date: string | Date) {
  return format(new Date(date), "d MMMM yyyy", { locale: te });
}

export function formatDateTime(date: string | Date) {
  return format(new Date(date), "d MMM yyyy, h:mm a", { locale: te });
}

export function readingTimeFromText(text: string) {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 180));
}

export function getYouTubeEmbedUrl(url: string) {
  const match =
    url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/live\/)([A-Za-z0-9_-]+)/) ||
    url.match(/youtube\.com\/embed\/([A-Za-z0-9_-]+)/);
  return match ? `https://www.youtube.com/embed/${match[1]}` : url;
}

export function truncateText(value: string, length = 130) {
  if (value.length <= length) return value;
  return `${value.slice(0, length).trim()}...`;
}

export function slugify(value: string) {
  return value
    .trim()
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\p{Letter}\p{Number}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
}
