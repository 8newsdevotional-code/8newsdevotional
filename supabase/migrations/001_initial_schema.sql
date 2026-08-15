create extension if not exists "pgcrypto";

create type public.article_status as enum ('draft', 'scheduled', 'published', 'archived');
create type public.comment_status as enum ('pending', 'approved', 'rejected', 'spam');
create type public.video_source as enum ('upload', 'youtube', 'live');
create type public.notification_status as enum ('draft', 'queued', 'sent', 'failed');

create table public.roles (
  id uuid primary key default gen_random_uuid(),
  name text not null unique check (name in ('super_admin', 'admin', 'editor', 'reporter')),
  label text not null,
  created_at timestamptz not null default now()
);

create table public.permissions (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  description text not null default ''
);

create table public.role_permissions (
  role_id uuid not null references public.roles(id) on delete cascade,
  permission_id uuid not null references public.permissions(id) on delete cascade,
  primary key (role_id, permission_id)
);

create table public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text not null,
  role_id uuid not null references public.roles(id),
  avatar_url text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  name_en text not null,
  slug text not null unique,
  description text not null,
  color text not null default '#f47c20',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.tags (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  created_at timestamptz not null default now()
);

create table public.articles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  subtitle text,
  excerpt text not null,
  content jsonb not null default '[]'::jsonb,
  hero_image_url text not null,
  image_alt text not null,
  category_id uuid not null references public.categories(id),
  author_id uuid references public.users(id) on delete set null,
  status public.article_status not null default 'draft',
  published_at timestamptz,
  scheduled_at timestamptz,
  reading_time integer not null default 1,
  featured boolean not null default false,
  breaking boolean not null default false,
  trending_score integer not null default 0,
  seo_title text,
  seo_description text,
  canonical_url text,
  search_vector tsvector generated always as (
    setweight(to_tsvector('simple', coalesce(title, '')), 'A') ||
    setweight(to_tsvector('simple', coalesce(excerpt, '')), 'B')
  ) stored,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint published_articles_have_date check (status <> 'published' or published_at is not null)
);

create table public.article_tags (
  article_id uuid not null references public.articles(id) on delete cascade,
  tag_id uuid not null references public.tags(id) on delete cascade,
  primary key (article_id, tag_id)
);

create table public.images (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  bucket text not null default 'media',
  path text not null,
  public_url text not null,
  mime_type text not null,
  width integer,
  height integer,
  size_bytes bigint not null default 0,
  alt_text text,
  uploaded_by uuid references public.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create table public.videos (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  source public.video_source not null default 'youtube',
  video_url text not null,
  thumbnail_url text,
  bucket text,
  path text,
  featured boolean not null default false,
  created_by uuid references public.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.comments (
  id uuid primary key default gen_random_uuid(),
  article_id uuid not null references public.articles(id) on delete cascade,
  parent_id uuid references public.comments(id) on delete cascade,
  name text not null,
  email text not null,
  body text not null,
  status public.comment_status not null default 'pending',
  ip_hash text,
  user_agent text,
  created_at timestamptz not null default now(),
  moderated_at timestamptz,
  moderated_by uuid references public.users(id) on delete set null
);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null,
  target_url text,
  status public.notification_status not null default 'draft',
  scheduled_at timestamptz,
  sent_at timestamptz,
  created_by uuid references public.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create table public.settings (
  key text primary key,
  value jsonb not null,
  is_public boolean not null default false,
  updated_at timestamptz not null default now(),
  updated_by uuid references public.users(id) on delete set null
);

create table public.advertisements (
  id uuid primary key default gen_random_uuid(),
  placement text not null,
  provider text not null default 'adsense',
  slot_id text not null,
  script text,
  active boolean not null default true,
  starts_at timestamptz,
  ends_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.seo (
  id uuid primary key default gen_random_uuid(),
  path text not null unique,
  title text not null,
  description text not null,
  canonical_url text,
  image_url text,
  no_index boolean not null default false,
  schema jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table public.panchangam_entries (
  id uuid primary key default gen_random_uuid(),
  date date not null unique,
  tithi text not null,
  nakshatram text not null,
  yoga text not null,
  karana text not null,
  sunrise text not null,
  sunset text not null,
  rahukalam text not null,
  yamagandam text not null,
  festivals text[] not null default '{}',
  source_note text,
  updated_at timestamptz not null default now(),
  updated_by uuid references public.users(id) on delete set null
);

create index articles_status_published_at_idx on public.articles(status, published_at desc);
create index articles_category_idx on public.articles(category_id);
create index articles_featured_idx on public.articles(featured) where featured = true;
create index articles_breaking_idx on public.articles(breaking) where breaking = true;
create index articles_search_idx on public.articles using gin(search_vector);
create index comments_article_status_idx on public.comments(article_id, status);
create index media_images_bucket_path_idx on public.images(bucket, path);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger users_set_updated_at before update on public.users for each row execute function public.set_updated_at();
create trigger categories_set_updated_at before update on public.categories for each row execute function public.set_updated_at();
create trigger articles_set_updated_at before update on public.articles for each row execute function public.set_updated_at();
create trigger videos_set_updated_at before update on public.videos for each row execute function public.set_updated_at();
create trigger advertisements_set_updated_at before update on public.advertisements for each row execute function public.set_updated_at();

create or replace function public.current_user_role()
returns text
language sql
security definer
set search_path = public
as $$
  select r.name
  from public.users u
  join public.roles r on r.id = u.role_id
  where u.id = auth.uid() and u.is_active = true
  limit 1;
$$;

create or replace function public.has_permission(permission_name text)
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.users u
    join public.roles r on r.id = u.role_id
    join public.role_permissions rp on rp.role_id = r.id
    join public.permissions p on p.id = rp.permission_id
    where u.id = auth.uid()
      and u.is_active = true
      and p.name = permission_name
  );
$$;

alter table public.roles enable row level security;
alter table public.permissions enable row level security;
alter table public.role_permissions enable row level security;
alter table public.users enable row level security;
alter table public.categories enable row level security;
alter table public.tags enable row level security;
alter table public.articles enable row level security;
alter table public.article_tags enable row level security;
alter table public.images enable row level security;
alter table public.videos enable row level security;
alter table public.comments enable row level security;
alter table public.notifications enable row level security;
alter table public.settings enable row level security;
alter table public.advertisements enable row level security;
alter table public.seo enable row level security;
alter table public.panchangam_entries enable row level security;

create policy "Public can read taxonomy" on public.categories for select using (true);
create policy "Public can read tags" on public.tags for select using (true);
create policy "Public can read published articles" on public.articles for select using (status = 'published' and published_at <= now());
create policy "Public can read article tags" on public.article_tags for select using (true);
create policy "Public can read approved comments" on public.comments for select using (status = 'approved');
create policy "Public can create comments" on public.comments for insert with check (status = 'pending');
create policy "Public can read public videos" on public.videos for select using (true);
create policy "Public can read public settings" on public.settings for select using (is_public = true);
create policy "Public can read active ads" on public.advertisements for select using (active = true);
create policy "Public can read seo" on public.seo for select using (true);
create policy "Public can read panchangam" on public.panchangam_entries for select using (true);

create policy "Editorial can read users" on public.users for select using (public.current_user_role() in ('super_admin', 'admin', 'editor'));
create policy "Users can read own profile" on public.users for select using (id = auth.uid());
create policy "Admins can manage users" on public.users for all using (public.has_permission('users.manage')) with check (public.has_permission('users.manage'));

create policy "Admins can read roles" on public.roles for select using (public.current_user_role() in ('super_admin', 'admin'));
create policy "Admins can read permissions" on public.permissions for select using (public.current_user_role() in ('super_admin', 'admin'));
create policy "Admins can manage roles" on public.role_permissions for all using (public.has_permission('roles.manage')) with check (public.has_permission('roles.manage'));

create policy "Editors can manage categories" on public.categories for all using (public.has_permission('settings.manage')) with check (public.has_permission('settings.manage'));
create policy "Editors can manage tags" on public.tags for all using (public.has_permission('articles.update')) with check (public.has_permission('articles.update'));
create policy "Editors can create articles" on public.articles for insert with check (public.has_permission('articles.create'));
create policy "Editors can update articles" on public.articles for update using (public.has_permission('articles.update')) with check (public.has_permission('articles.update'));
create policy "Editors can delete articles" on public.articles for delete using (public.has_permission('articles.delete'));
create policy "Editors can manage article tags" on public.article_tags for all using (public.has_permission('articles.update')) with check (public.has_permission('articles.update'));

create policy "Editors can manage images" on public.images for all using (public.has_permission('media.manage')) with check (public.has_permission('media.manage'));
create policy "Editors can manage videos" on public.videos for all using (public.has_permission('media.manage')) with check (public.has_permission('media.manage'));
create policy "Editors can moderate comments" on public.comments for update using (public.has_permission('articles.publish')) with check (public.has_permission('articles.publish'));
create policy "Editors can manage notifications" on public.notifications for all using (public.has_permission('notifications.send')) with check (public.has_permission('notifications.send'));
create policy "Editors can manage settings" on public.settings for all using (public.has_permission('settings.manage')) with check (public.has_permission('settings.manage'));
create policy "Editors can manage ads" on public.advertisements for all using (public.has_permission('ads.manage')) with check (public.has_permission('ads.manage'));
create policy "Editors can manage seo" on public.seo for all using (public.has_permission('seo.manage')) with check (public.has_permission('seo.manage'));
create policy "Editors can manage panchangam" on public.panchangam_entries for all using (public.has_permission('settings.manage')) with check (public.has_permission('settings.manage'));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('media', 'media', true, 10485760, array['image/jpeg', 'image/png', 'image/webp', 'image/avif']),
  ('videos', 'videos', true, 104857600, array['video/mp4', 'video/webm', 'video/quicktime']),
  ('brand', 'brand', true, 5242880, array['image/png', 'image/svg+xml', 'image/webp'])
on conflict (id) do nothing;

create policy "Public can read storage objects" on storage.objects for select using (bucket_id in ('media', 'videos', 'brand'));
create policy "Editors can upload storage objects" on storage.objects for insert with check (bucket_id in ('media', 'videos', 'brand') and public.has_permission('media.manage'));
create policy "Editors can update storage objects" on storage.objects for update using (bucket_id in ('media', 'videos', 'brand') and public.has_permission('media.manage'));
create policy "Editors can delete storage objects" on storage.objects for delete using (bucket_id in ('media', 'videos', 'brand') and public.has_permission('media.manage'));
