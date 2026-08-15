import Image from "next/image";
import { MapPin } from "lucide-react";
import { Card } from "@/components/ui/card";
import { SectionHeader } from "@/components/home/section-header";
import type { Temple } from "@/types";

export function FeaturedTemples({ temples }: { temples: Temple[] }) {
  return (
    <section className="section-band py-10">
      <div className="container">
        <SectionHeader eyebrow="Temples" title="ప్రత్యేక ఆలయాలు" href="/temple-history" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {temples.map((temple) => (
            <Card key={temple.id} className="overflow-hidden">
              <div className="relative aspect-[4/3] bg-muted">
                <Image src={temple.image} alt={temple.name} fill sizes="(max-width: 768px) 100vw, 25vw" className="object-cover" />
              </div>
              <div className="space-y-2 p-4">
                <h3 className="font-display text-lg font-bold">{temple.name}</h3>
                <p className="flex items-center gap-1 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  {temple.location}
                </p>
                <p className="line-clamp-2 text-sm leading-6 text-muted-foreground">{temple.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
