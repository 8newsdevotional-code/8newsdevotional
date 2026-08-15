import type { ArticleCategory } from "@/types";

export interface NavItem {
  title: string;
  titleEn: string;
  href: string;
  category?: ArticleCategory;
  description?: string;
}

export const primaryNavigation: NavItem[] = [
  { title: "హోమ్", titleEn: "Home", href: "/" },
  {
    title: "ఆలయ వార్తలు",
    titleEn: "Temple News",
    href: "/temple-news",
    category: "temple-news",
    description: "ప్రధాన ఆలయాల తాజా విశేషాలు"
  },
  {
    title: "నిత్య దర్శనం",
    titleEn: "Daily Darshan",
    href: "/daily-darshan",
    category: "daily-darshan",
    description: "రోజువారీ దర్శన ఫోటోలు మరియు అప్‌డేట్లు"
  },
  {
    title: "పండుగలు",
    titleEn: "Festivals",
    href: "/festivals",
    category: "festivals",
    description: "ఉత్సవాలు, బ్రహ్మోత్సవాలు, ప్రత్యేక పూజలు"
  },
  {
    title: "పంచాంగం",
    titleEn: "Panchangam",
    href: "/panchangam",
    category: "panchangam",
    description: "తిథి, నక్షత్రం, రాహుకాలం వివరాలు"
  }
];

export const devotionalNavigation: NavItem[] = [
  { title: "ఆధ్యాత్మిక వార్తలు", titleEn: "Spiritual News", href: "/spiritual-news", category: "spiritual-news" },
  { title: "శ్లోకాలు", titleEn: "Slokas", href: "/slokas", category: "slokas" },
  { title: "మంత్రాలు", titleEn: "Mantras", href: "/mantras", category: "mantras" },
  { title: "భజనలు", titleEn: "Bhajans", href: "/bhajans", category: "bhajans" },
  { title: "భక్తి పాటలు", titleEn: "Devotional Songs", href: "/devotional-songs", category: "devotional-songs" },
  { title: "ఆలయ చరిత్ర", titleEn: "Temple History", href: "/temple-history", category: "temple-history" },
  { title: "ఆలయ ఈవెంట్లు", titleEn: "Temple Events", href: "/temple-events", category: "temple-events" },
  { title: "ఆలయ సమయాలు", titleEn: "Temple Timings", href: "/temple-timings", category: "temple-timings" },
  { title: "ఆలయ వీడియోలు", titleEn: "Temple Videos", href: "/temple-videos", category: "temple-videos" },
  { title: "ఫోటో గ్యాలరీ", titleEn: "Photo Gallery", href: "/photo-gallery", category: "photo-gallery" },
  { title: "ప్రత్యక్ష దర్శనం", titleEn: "Live Darshan", href: "/live-darshan", category: "live-darshan" }
];

export const utilityNavigation: NavItem[] = [
  { title: "గురించి", titleEn: "About", href: "/about" },
  { title: "సంప్రదించండి", titleEn: "Contact", href: "/contact" }
];

export const allNavigation = [...primaryNavigation, ...devotionalNavigation, ...utilityNavigation];
