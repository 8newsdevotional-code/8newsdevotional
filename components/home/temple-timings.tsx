import { Clock3 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Temple } from "@/types";

export function TempleTimings({ temples }: { temples: Temple[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock3 className="h-5 w-5 text-primary" />
          ఆలయ సమయాలు
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {temples.map((temple) => (
          <div key={temple.id} className="flex items-start justify-between gap-4 rounded-md bg-muted p-3 text-sm">
            <div>
              <p className="font-semibold">{temple.name}</p>
              <p className="text-muted-foreground">{temple.deity}</p>
            </div>
            <p className="text-right font-semibold">{temple.timings}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
