import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SectionHeader({
  eyebrow,
  title,
  description,
  href
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  href?: string;
}) {
  return (
    <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
      <div>
        {eyebrow ? <p className="mb-1 text-sm font-bold uppercase text-primary">{eyebrow}</p> : null}
        <h2 className="font-display text-2xl font-black leading-tight md:text-3xl">{title}</h2>
        {description ? <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">{description}</p> : null}
      </div>
      {href ? (
        <Button asChild variant="ghost" className="self-start md:self-auto">
          <Link href={href}>
            చూడండి
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      ) : null}
    </div>
  );
}
