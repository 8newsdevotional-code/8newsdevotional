import { LiveVideos } from "@/components/home/live-videos";
import { createMetadata } from "@/lib/seo/metadata";
import { getFeaturedTemples, getVideos } from "@/services/media.service";

export const metadata = createMetadata({
  title: "ప్రత్యక్ష దర్శనం | 8 NEWS Devotional",
  description: "అధికారిక ఆలయ YouTube ప్రత్యక్ష దర్శనం, భక్తుల కోసం లైవ్ స్ట్రీమ్ గైడ్."
});

export default async function LiveDarshanPage() {
  const [videos, temples] = await Promise.all([getVideos({ featured: true }), getFeaturedTemples()]);
  return (
    <>
      <section className="container py-10">
        <p className="mb-2 text-sm font-bold uppercase text-primary">Live Darshan</p>
        <h1 className="font-display text-4xl font-black">ప్రత్యక్ష ఆలయ దర్శనం</h1>
        <p className="mt-4 max-w-3xl leading-8 text-muted-foreground">
          అధికారికంగా ధృవీకరించిన లేదా ఎడిటోరియల్‌గా సమీక్షించిన YouTube ప్రత్యక్ష ప్రసారాలను ఒకే చోట చూడండి.
        </p>
      </section>
      <LiveVideos videos={videos} />
      <section className="container grid gap-4 py-10 md:grid-cols-2 lg:grid-cols-4">
        {temples.map((temple) => (
          <div key={temple.id} className="rounded-lg border bg-card p-4 shadow-soft">
            <h2 className="font-display text-lg font-bold">{temple.name}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{temple.location}</p>
            <p className="mt-3 text-sm font-semibold">దర్శనం: {temple.timings}</p>
          </div>
        ))}
      </section>
    </>
  );
}
