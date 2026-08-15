export const siteConfig = {
  name: "8 NEWS Devotional",
  shortName: "8 Devotional",
  description:
    "తెలుగు భక్తి వార్తలు, ఆలయ సమాచారం, పంచాంగం, పండుగలు, ప్రత్యక్ష దర్శనం, స్తోత్రాలు మరియు ఆధ్యాత్మిక విశేషాల కోసం ప్రీమియం డిజిటల్ వేదిక.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  locale: "te_IN",
  logoPath: "/brand/8-news-logo.png",
  fallbackIconPath: "/icons/devotional-icon.svg",
  social: {
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || "https://facebook.com/8news",
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://instagram.com/8news",
    youtube: process.env.NEXT_PUBLIC_YOUTUBE_URL || "https://youtube.com/@8news",
    telegram: process.env.NEXT_PUBLIC_TELEGRAM_URL || "https://t.me/8news",
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_CHANNEL || "https://whatsapp.com/channel/8news"
  }
};
