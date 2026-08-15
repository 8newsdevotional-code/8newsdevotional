import { AdSlot } from "@/components/home/ad-slot";
import { DailyDarshan } from "@/components/home/daily-darshan";
import { DonationInfo } from "@/components/home/donation-info";
import { EditorsPicks } from "@/components/home/editors-picks";
import { FeaturedTemples } from "@/components/home/featured-temples";
import { FestivalBanner } from "@/components/home/festival-banner";
import { GalleryPreview } from "@/components/home/gallery-preview";
import { Hero } from "@/components/home/hero";
import { LatestArticles } from "@/components/home/latest-articles";
import { LiveVideos } from "@/components/home/live-videos";
import { Newsletter } from "@/components/home/newsletter";
import { PanchangamCard } from "@/components/home/panchangam-card";
import { PopularTemples } from "@/components/home/popular-temples";
import { QuoteCard } from "@/components/home/quote-card";
import { TempleTimings } from "@/components/home/temple-timings";
import { TopHeadlines } from "@/components/home/top-headlines";
import { TrendingArticles } from "@/components/home/trending-articles";
import { getArticles } from "@/services/articles.service";
import { getFeaturedTemples, getGalleryItems, getVideos } from "@/services/media.service";
import { getTodayPanchangam } from "@/services/settings.service";

export const revalidate = 300;

export default async function HomePage() {
  const [allArticles, featuredArticles, trendingArticles, temples, videos, galleryItems, panchangam] =
    await Promise.all([
      getArticles({ limit: 12 }),
      getArticles({ featured: true, limit: 4 }),
      getArticles({ trending: true, limit: 5 }),
      getFeaturedTemples(),
      getVideos({ featured: true }),
      getGalleryItems(),
      getTodayPanchangam()
    ]);

  const heroArticle = featuredArticles[0] ?? allArticles[0];

  return (
    <>
      <Hero article={heroArticle} />
      <TopHeadlines articles={allArticles.slice(0, 6)} />
      <FeaturedTemples temples={temples} />
      <FestivalBanner />
      <section className="container grid gap-6 py-10 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <LatestArticles articles={allArticles.slice(0, 6)} />
          <AdSlot placement="inArticle" />
        </div>
        <aside className="space-y-6">
          <PanchangamCard panchangam={panchangam} />
          <QuoteCard />
          <TrendingArticles articles={trendingArticles.slice(0, 4)} />
          <PopularTemples temples={temples} />
          <TempleTimings temples={temples} />
          <DonationInfo />
          <AdSlot placement="sidebar" className="min-h-72" />
        </aside>
      </section>
      <DailyDarshan temples={temples} />
      <LiveVideos videos={videos} />
      <GalleryPreview items={galleryItems} />
      <section className="container grid gap-6 py-10 lg:grid-cols-2">
        <EditorsPicks articles={featuredArticles.slice(0, 4)} />
        <AdSlot placement="footer" className="min-h-72" />
      </section>
      <Newsletter />
    </>
  );
}
