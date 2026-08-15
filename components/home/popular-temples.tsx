import { Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Temple } from "@/types";

export function PopularTemples({ temples }: { temples: Temple[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>ప్రసిద్ధ ఆలయాలు</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3">
        {temples.map((temple) => (
          <div key={temple.id} className="rounded-md border p-3">
            <h3 className="font-semibold">{temple.name}</h3>
            <p className="text-sm text-muted-foreground">{temple.location}</p>
            <p className="mt-2 flex items-center gap-2 text-sm">
              <Clock className="h-4 w-4 text-primary" />
              {temple.timings}
            </p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
