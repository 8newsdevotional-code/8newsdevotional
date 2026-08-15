import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionHeader } from "@/components/home/section-header";
import type { Temple } from "@/types";

export function DailyDarshan({ temples }: { temples: Temple[] }) {
  const temple = temples[0];
  if (!temple) return null;

  return (
    <section className="container py-10">
      <SectionHeader eyebrow="Daily Darshan" title="నిత్య దర్శనం" href="/daily-darshan" />
      <Card className="grid overflow-hidden lg:grid-cols-[1.15fr_0.85fr]">
        <div className="relative min-h-[320px] bg-muted">
          <Image src={temple.image} alt={temple.name} fill sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover" />
        </div>
        <div className="flex flex-col justify-center gap-4 p-6">
          <Badge variant="secondary" className="w-fit">
            ఈరోజు అలంకరణ
          </Badge>
          <h3 className="font-display text-3xl font-black">{temple.name}</h3>
          <p className="leading-7 text-muted-foreground">{temple.description}</p>
          <p className="text-sm font-semibold">దర్శనం: {temple.timings}</p>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/daily-darshan">ఫోటోలు చూడండి</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/live-darshan">ప్రత్యక్ష దర్శనం</Link>
            </Button>
          </div>
        </div>
      </Card>
    </section>
  );
}
