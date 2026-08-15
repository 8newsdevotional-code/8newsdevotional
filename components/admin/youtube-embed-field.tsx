"use client";

import * as React from "react";
import { Input } from "@/components/ui/input";
import { getYouTubeEmbedUrl } from "@/lib/utils";

export function YoutubeEmbedField() {
  const [url, setUrl] = React.useState("");
  const embedUrl = url ? getYouTubeEmbedUrl(url) : "";

  return (
    <div className="grid gap-3 rounded-lg border bg-card p-5 shadow-soft">
      <Input value={url} onChange={(event) => setUrl(event.target.value)} placeholder="YouTube or YouTube Live URL" />
      {embedUrl ? (
        <div className="aspect-video overflow-hidden rounded-lg bg-temple-900">
          <iframe
            src={embedUrl}
            title="YouTube preview"
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      ) : null}
    </div>
  );
}
