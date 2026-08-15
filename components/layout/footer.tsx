import Link from "next/link";
import { Mail, MapPin, Rss } from "lucide-react";
import { allNavigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/layout/brand-logo";
import { SocialIcons } from "@/components/layout/social-icons";

export function Footer() {
  return (
    <footer className="border-t bg-temple-900 text-white">
      <div className="container grid gap-8 py-10 lg:grid-cols-[1.2fr_1fr_1fr]">
        <div className="space-y-4">
          <BrandLogo className="brightness-110" />
          <p className="max-w-md text-sm leading-7 text-white/78">{siteConfig.description}</p>
          <SocialIcons />
        </div>
        <div>
          <h2 className="mb-4 font-display text-lg font-bold">విభాగాలు</h2>
          <div className="grid grid-cols-2 gap-2 text-sm text-white/80">
            {allNavigation.slice(0, 12).map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-white">
                {item.title}
              </Link>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <h2 className="font-display text-lg font-bold">సంప్రదింపు</h2>
          <p className="flex items-center gap-2 text-sm text-white/78">
            <MapPin className="h-4 w-4" /> Hyderabad, Telangana
          </p>
          <p className="flex items-center gap-2 text-sm text-white/78">
            <Mail className="h-4 w-4" /> devotional@8news.example
          </p>
          <Button asChild variant="secondary">
            <Link href="/rss.xml">
              <Rss className="h-4 w-4" />
              RSS Feed
            </Link>
          </Button>
        </div>
      </div>
      <div className="border-t border-white/10 py-4">
        <div className="container flex flex-col gap-2 text-xs text-white/60 md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} 8 NEWS Devotional. All rights reserved.</span>
          <span>Secure Telugu devotional media platform powered by Supabase and Next.js.</span>
        </div>
      </div>
    </footer>
  );
}
