import Link from "next/link";
import {
  Bell,
  FileText,
  FolderTree,
  Gauge,
  ImageIcon,
  Megaphone,
  SearchCheck,
  Settings,
  Shield,
  Tags,
  Users,
  Video
} from "lucide-react";
import type { ReactNode } from "react";
import { logoutAction } from "@/actions/auth";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/layout/brand-logo";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import type { AdminProfile } from "@/types";

const adminNav = [
  { href: "/admin", label: "Dashboard", icon: Gauge },
  { href: "/admin/articles", label: "Articles", icon: FileText },
  { href: "/admin/categories", label: "Categories", icon: FolderTree },
  { href: "/admin/tags", label: "Tags", icon: Tags },
  { href: "/admin/media", label: "Media", icon: ImageIcon },
  { href: "/admin/videos", label: "Videos", icon: Video },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/roles", label: "Roles", icon: Shield },
  { href: "/admin/ads", label: "Ads", icon: Megaphone },
  { href: "/admin/seo", label: "SEO", icon: SearchCheck },
  { href: "/admin/notifications", label: "Push", icon: Bell },
  { href: "/admin/settings", label: "Settings", icon: Settings }
];

export function AdminShell({ profile, children }: { profile: AdminProfile | null; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-muted/50">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 border-r bg-card lg:block">
        <div className="flex h-20 items-center border-b px-5">
          <BrandLogo />
        </div>
        <nav className="grid gap-1 p-4" aria-label="Admin navigation">
          {adminNav.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href} className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-semibold hover:bg-muted">
                <Icon className="h-4 w-4 text-primary" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>
      <div className="lg:pl-72">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-background/92 px-4 backdrop-blur lg:px-6">
          <div>
            <p className="text-sm font-bold">Admin Panel</p>
            <p className="text-xs text-muted-foreground">{profile?.fullName ?? "Unauthorized"}</p>
          </div>
          <form action={logoutAction}>
            <Button variant="outline" size="sm" type="submit">
              Logout
            </Button>
          </form>
        </header>
        <main className="p-4 lg:p-6">
          {!isSupabaseConfigured() ? (
            <Alert className="mb-5 border-primary/40 bg-saffron-50 text-temple-900">
              Supabase env vars are not configured, so the admin panel is running in safe demo mode. Configure `.env.local`
              and apply the migration to enable real authentication, storage, and database writes.
            </Alert>
          ) : null}
          {children}
        </main>
      </div>
    </div>
  );
}
