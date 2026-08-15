import { Play } from "lucide-react";
import { Card } from "@/components/ui/card";
import { SectionHeader } from "@/components/home/section-header";
import { getYouTubeEmbedUrl } from "@/lib/utils";
import type { VideoAsset } from "@/types";

export function LiveVideos({ videos }: { videos: VideoAsset[] }) {
  return (
    <section className="section-band py-10">
      <div className="container">
        <SectionHeader eyebrow="Live" title="ప్రత్యక్ష ఆలయ వీడియోలు" href="/live-darshan" />
        <div className="grid gap-5 md:grid-cols-2">
          {videos.map((video) => (
            <Card key={video.id} className="overflow-hidden">
              <div className="relative aspect-video bg-temple-900">
                <iframe
                  src={getYouTubeEmbedUrl(video.videoUrl)}
                  title={video.title}
                  className="h-full w-full"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
              <div className="flex items-start gap-3 p-4">
                <span className="rounded-md bg-primary p-2 text-primary-foreground">
                  <Play className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold">{video.title}</h3>
                  {video.description ? <p className="text-sm text-muted-foreground">{video.description}</p> : null}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
