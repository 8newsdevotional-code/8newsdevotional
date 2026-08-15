import { Quote } from "lucide-react";
import { dailyQuote } from "@/constants/devotional";
import { Card, CardContent } from "@/components/ui/card";

export function QuoteCard() {
  return (
    <Card className="bg-secondary text-secondary-foreground">
      <CardContent className="p-5">
        <Quote className="mb-4 h-7 w-7 opacity-80" />
        <p className="font-display text-xl font-bold leading-9">{dailyQuote.quote}</p>
        <p className="mt-4 text-sm opacity-80">{dailyQuote.attribution}</p>
      </CardContent>
    </Card>
  );
}
