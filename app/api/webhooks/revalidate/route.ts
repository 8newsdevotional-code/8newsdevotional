import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const secret = request.nextUrl.searchParams.get("secret");
  if (!process.env.REVALIDATE_SECRET || secret !== process.env.REVALIDATE_SECRET) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json().catch(() => ({}))) as { path?: string; tag?: string };
  if (body.tag) revalidateTag(body.tag);
  if (body.path) revalidatePath(body.path);

  return NextResponse.json({ revalidated: true, now: new Date().toISOString() });
}
