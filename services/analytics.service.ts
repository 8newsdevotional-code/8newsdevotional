import { dashboardMetrics } from "@/lib/sample-data";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export async function getDashboardMetrics() {
  const supabase = createSupabaseAdminClient();
  if (!supabase) return dashboardMetrics;

  const [{ count: published }, { count: comments }, { count: media }] = await Promise.all([
    supabase.from("articles").select("id", { count: "exact", head: true }).eq("status", "published"),
    supabase.from("comments").select("id", { count: "exact", head: true }),
    supabase.from("images").select("id", { count: "exact", head: true })
  ]);

  return [
    { label: "Published Articles", value: String(published ?? 0), change: "Live", tone: "primary" as const },
    { label: "Comments", value: String(comments ?? 0), change: "Moderation", tone: "accent" as const },
    { label: "Media Assets", value: String(media ?? 0), change: "Storage", tone: "secondary" as const },
    { label: "Push Subscribers", value: "0", change: "Configure", tone: "secondary" as const }
  ];
}
