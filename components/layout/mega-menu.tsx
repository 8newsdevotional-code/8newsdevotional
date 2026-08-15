import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { devotionalNavigation, primaryNavigation } from "@/config/navigation";

export function MegaMenu() {
  return (
    <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
      {primaryNavigation.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="rounded-md px-3 py-2 text-sm font-semibold transition-colors hover:bg-muted focus-visible:bg-muted focus-visible:outline-none"
        >
          {item.title}
        </Link>
      ))}
      <div className="group relative">
        <button
          type="button"
          className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-semibold transition-colors hover:bg-muted focus-visible:bg-muted focus-visible:outline-none"
          aria-haspopup="menu"
        >
          మరిన్ని
          <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
        </button>
        <div className="invisible absolute right-0 top-full z-50 w-[620px] translate-y-2 rounded-lg border bg-card p-4 opacity-0 shadow-lift transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
          <div className="grid grid-cols-2 gap-2">
            {devotionalNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md p-3 transition-colors hover:bg-muted focus-visible:bg-muted focus-visible:outline-none"
              >
                <span className="block font-semibold">{item.title}</span>
                <span className="text-xs text-muted-foreground">{item.titleEn}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
