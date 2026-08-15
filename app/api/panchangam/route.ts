import { NextResponse } from "next/server";
import { getTodayPanchangam } from "@/services/settings.service";

export async function GET() {
  return NextResponse.json({ panchangam: await getTodayPanchangam() });
}
