import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { SectionHeader } from "@/components/home/section-header";
import type { GalleryItem } from "@/types";

export function GalleryPreview({ items }: { items: GalleryItem[] }) {
  return (
    <section className="container py-10">
      <SectionHeader eyebrow="Gallery" title="ఫోటో & వీడియో గ్యాలరీ" href="/photo-gallery" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <Link key={item.id} href={item.href} className="group relative aspect-[4/5] overflow-hidden rounded-lg bg-muted">
            <Image src={item.image} alt={item.title} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/78 to-transparent p-4 text-white">
              <Badge variant={item.type === "video" ? "accent" : "secondary"} className="mb-2">
                {item.type === "video" ? "వీడియో" : "ఫోటో"}
              </Badge>
              <h3 className="font-display text-lg font-bold">{item.title}</h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
