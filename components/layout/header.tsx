import { getArticles } from "@/services/articles.service";
import { BrandLogo } from "@/components/layout/brand-logo";
import { BreakingNewsTicker } from "@/components/layout/breaking-news-ticker";
import { MegaMenu } from "@/components/layout/mega-menu";
import { MobileNav } from "@/components/layout/mobile-nav";
import { SearchCommand } from "@/components/layout/search-command";
import { SocialIcons } from "@/components/layout/social-icons";
import { ThemeToggle } from "@/components/layout/theme-toggle";

export async function Header() {
  const breakingArticles = await getArticles({ breaking: true, limit: 6 });

  return (
    <header className="sticky top-0 z-50 border-b glass-nav">
      <BreakingNewsTicker articles={breakingArticles} />
      <div className="container flex h-20 items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <MobileNav />
          <BrandLogo />
        </div>
        <MegaMenu />
        <div className="flex items-center gap-1">
          <div className="hidden xl:block">
            <SocialIcons compact />
          </div>
          <SearchCommand />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
