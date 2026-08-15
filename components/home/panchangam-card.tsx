import Link from "next/link";
import { Sunrise, Sunset } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatTeluguDate } from "@/lib/utils";
import type { Panchangam } from "@/types";

export function PanchangamCard({ panchangam }: { panchangam: Panchangam }) {
  const rows = [
    ["తిథి", panchangam.tithi],
    ["నక్షత్రం", panchangam.nakshatram],
    ["యోగం", panchangam.yoga],
    ["కరణం", panchangam.karana],
    ["రాహుకాలం", panchangam.rahukalam],
    ["యమగండం", panchangam.yamagandam]
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>ఈరోజు పంచాంగం</CardTitle>
        <p className="text-sm text-muted-foreground">{formatTeluguDate(panchangam.date)}</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-md bg-muted p-3">
            <Sunrise className="mb-2 h-5 w-5 text-primary" />
            <p className="text-xs text-muted-foreground">సూర్యోదయం</p>
            <p className="font-bold">{panchangam.sunrise}</p>
          </div>
          <div className="rounded-md bg-muted p-3">
            <Sunset className="mb-2 h-5 w-5 text-accent" />
            <p className="text-xs text-muted-foreground">సూర్యాస్తమయం</p>
            <p className="font-bold">{panchangam.sunset}</p>
          </div>
        </div>
        <div className="grid gap-2">
          {rows.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4 rounded-md border px-3 py-2 text-sm">
              <span className="font-semibold">{label}</span>
              <span className="text-right text-muted-foreground">{value}</span>
            </div>
          ))}
        </div>
        <Button asChild variant="secondary" className="w-full">
          <Link href="/panchangam">పూర్తి పంచాంగం</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
