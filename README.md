# 8 NEWS Devotional

Premium Telugu devotional news portal built with Next.js 15, React 19, TypeScript, Tailwind CSS, Supabase, PostgreSQL, Server Actions, and App Router.

## Quick Start

1. Copy `.env.example` to `.env.local` and fill Supabase credentials.
2. Place the original uploaded logo at `public/brand/8-news-logo.png`.
3. Run `pnpm install`.
4. Run `pnpm dev`.
5. Apply `supabase/migrations/001_initial_schema.sql` in Supabase SQL editor.
6. Seed editorial data with `supabase/seed.sql`.

## Production

- Deploy to Vercel.
- Set all environment variables from `.env.example`.
- Create Supabase Storage buckets: `media`, `videos`, and `brand`.
- Enable Supabase email authentication and password recovery.
- Configure Google AdSense client ID in `NEXT_PUBLIC_ADSENSE_CLIENT`.
- Use `/admin` for editorial operations after assigning an admin role in Supabase.

## Major Features

- Telugu-first responsive public portal
- Breaking news ticker, headlines, Panchangam, live darshan, galleries, temple timings, newsletter
- Full article pages with Open Graph, JSON-LD, breadcrumbs, social sharing, comments, related content
- Admin dashboard for articles, media, videos, roles, ads, SEO, notifications, and settings
- Supabase authentication, role-based access, normalized PostgreSQL schema, RLS, storage policies
- PWA manifest, service worker, offline route, robots, sitemap, RSS, image sitemap
- Security headers, route protection, rate limiting helpers, validation, and sanitization
