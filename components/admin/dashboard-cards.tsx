import { Activity, BarChart3, Radio, UsersRound } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { DashboardMetric } from "@/types";

const icons = [BarChart3, UsersRound, Radio, Activity];

export function DashboardCards({ metrics }: { metrics: DashboardMetric[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric, index) => {
        const Icon = icons[index] ?? Activity;
        return (
          <Card key={metric.label}>
            <CardContent className="p-5">
              <div className="mb-5 flex items-center justify-between">
                <span className="rounded-md bg-muted p-2">
                  <Icon className="h-5 w-5 text-primary" />
                </span>
                <span className="text-xs font-bold text-secondary">{metric.change}</span>
              </div>
              <p className="text-sm text-muted-foreground">{metric.label}</p>
              <p className="mt-1 text-3xl font-black">{metric.value}</p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
