import { YoutubeEmbedField } from "@/components/admin/youtube-embed-field";
import { DataTable } from "@/components/admin/data-table";
import { Badge } from "@/components/ui/badge";
import { TableCell, TableRow } from "@/components/ui/table";
import { getVideos } from "@/services/media.service";

export default async function AdminVideosPage() {
  const videos = await getVideos();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-black">Videos</h1>
        <p className="text-sm text-muted-foreground">Manage uploaded videos, YouTube embeds, featured videos, and live temple streams.</p>
      </div>
      <YoutubeEmbedField />
      <DataTable columns={["Title", "Source", "Featured", "URL"]}>
        {videos.map((video) => (
          <TableRow key={video.id}>
            <TableCell className="font-semibold">{video.title}</TableCell>
            <TableCell>{video.source}</TableCell>
            <TableCell>{video.featured ? <Badge variant="secondary">Featured</Badge> : <Badge variant="muted">Standard</Badge>}</TableCell>
            <TableCell className="max-w-sm truncate">{video.videoUrl}</TableCell>
          </TableRow>
        ))}
      </DataTable>
    </div>
  );
}
