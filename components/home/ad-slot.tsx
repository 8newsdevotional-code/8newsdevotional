import { adConfig } from "@/config/ads";
import { cn } from "@/lib/utils";

export function AdSlot({
  placement,
  className
}: {
  placement: keyof typeof adConfig.placements;
  className?: string;
}) {
  return (
    <aside
      className={cn(
        "flex min-h-24 items-center justify-center rounded-lg border border-dashed bg-muted/60 p-4 text-center text-xs font-semibold uppercase text-muted-foreground",
        className
      )}
      aria-label={`${placement} advertisement`}
      data-ad-placement={adConfig.placements[placement]}
    >
      {adConfig.adsenseClient ? (
        <ins
          className="adsbygoogle block w-full"
          data-ad-client={adConfig.adsenseClient}
          data-ad-slot={adConfig.placements[placement]}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      ) : (
        "Advertisement"
      )}
    </aside>
  );
}
