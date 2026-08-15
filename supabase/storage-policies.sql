-- These policies are included in the initial migration. Keep this file for teams that prefer
-- applying storage policies separately in the Supabase SQL editor.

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
