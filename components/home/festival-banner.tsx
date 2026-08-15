import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { festivalHighlights } from "@/constants/devotional";
import { Button } from "@/components/ui/button";

export function FestivalBanner() {
  return (
    <section className="container py-8">
      <div className="grid gap-6 rounded-lg border bg-[linear-gradient(135deg,#1d1711,#075c65_55%,#861441)] p-6 text-white shadow-lift lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <p className="mb-2 flex items-center gap-2 text-sm font-bold uppercase text-saffron-100">
            <CalendarDays className="h-4 w-4" />
            Festival Desk
          </p>
          <h2 className="font-display text-3xl font-black">ఈ వారపు పండుగ ప్రత్యేకాలు</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {festivalHighlights.map((item) => (
              <span key={item} className="rounded-md bg-white/12 px-3 py-2 text-sm">
                {item}
              </span>
            ))}
          </div>
        </div>
        <Button asChild size="lg" className="bg-white text-temple-900 hover:bg-white/90">
          <Link href="/festivals">పండుగ వివరాలు</Link>
        </Button>
      </div>
    </section>
  );
}
