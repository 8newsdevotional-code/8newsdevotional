import { fallbackPanchangam } from "@/constants/panchangam";
import { panchangamToday } from "@/lib/sample-data";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { Panchangam } from "@/types";

export async function getTodayPanchangam(): Promise<Panchangam> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return panchangamToday;

  const today = new Date().toISOString().slice(0, 10);
  const { data, error } = await (supabase as any)
    .from("panchangam_entries")
    .select("*")
    .eq("date", today)
    .maybeSingle();

  if (error || !data) return fallbackPanchangam;
  const row = data as any;

  return {
    date: row.date,
    tithi: row.tithi,
    nakshatram: row.nakshatram,
    yoga: row.yoga,
    karana: row.karana,
    sunrise: row.sunrise,
    sunset: row.sunset,
    rahukalam: row.rahukalam,
    yamagandam: row.yamagandam,
    festivals: row.festivals ?? []
  };
}
