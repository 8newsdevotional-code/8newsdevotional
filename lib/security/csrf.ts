import { cookies } from "next/headers";

const COOKIE_NAME = "eight_news_csrf";

export async function getCsrfToken() {
  const cookieStore = await cookies();
  const existing = cookieStore.get(COOKIE_NAME)?.value;
  if (existing) return existing;

  const token = crypto.randomUUID();
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/"
  });
  return token;
}

export async function verifyCsrfToken(token?: string | null) {
  const cookieStore = await cookies();
  return Boolean(token && cookieStore.get(COOKIE_NAME)?.value === token);
}
