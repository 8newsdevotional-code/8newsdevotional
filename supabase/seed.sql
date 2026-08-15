insert into public.roles (name, label)
values
  ('super_admin', 'Super Admin'),
  ('admin', 'Admin'),
  ('editor', 'Editor'),
  ('reporter', 'Reporter')
on conflict (name) do update set label = excluded.label;

insert into public.permissions (name, description)
values
  ('articles.create', 'Create draft and scheduled articles'),
  ('articles.update', 'Update articles'),
  ('articles.delete', 'Delete articles'),
  ('articles.publish', 'Publish articles'),
  ('media.manage', 'Manage media assets'),
  ('ads.manage', 'Manage advertisements'),
  ('seo.manage', 'Manage SEO records'),
  ('settings.manage', 'Manage portal settings'),
  ('users.manage', 'Manage users'),
  ('roles.manage', 'Manage roles'),
  ('notifications.send', 'Send push notifications')
on conflict (name) do update set description = excluded.description;

insert into public.role_permissions (role_id, permission_id)
select r.id, p.id
from public.roles r
join public.permissions p on
  r.name = 'super_admin'
  or (r.name = 'admin' and p.name in ('articles.create','articles.update','articles.delete','articles.publish','media.manage','ads.manage','seo.manage','settings.manage','notifications.send'))
  or (r.name = 'editor' and p.name in ('articles.create','articles.update','articles.publish','media.manage','seo.manage'))
  or (r.name = 'reporter' and p.name in ('articles.create','articles.update','media.manage'))
on conflict do nothing;

insert into public.categories (id, name, name_en, slug, description, color, sort_order)
values
  ('2fd5d006-7eda-49c6-bd58-3c056cde0001','ఆలయ వార్తలు','Temple News','temple-news','ప్రధాన ఆలయాల తాజా విశేషాలు.','#f47c20',1),
  ('2fd5d006-7eda-49c6-bd58-3c056cde0002','నిత్య దర్శనం','Daily Darshan','daily-darshan','రోజువారీ దర్శనాలు, అలంకరణలు.','#007c89',2),
  ('2fd5d006-7eda-49c6-bd58-3c056cde0003','పండుగలు','Festivals','festivals','వ్రతాలు, పూజా విధానం, ఉత్సవాలు.','#b42359',3),
  ('2fd5d006-7eda-49c6-bd58-3c056cde0004','పంచాంగం','Panchangam','panchangam','తిథి, నక్షత్రం, రాహుకాలం.','#7c3aed',4),
  ('2fd5d006-7eda-49c6-bd58-3c056cde0005','ఆధ్యాత్మిక వార్తలు','Spiritual News','spiritual-news','ప్రవచనాలు, సేవా కార్యక్రమాలు.','#166534',5),
  ('2fd5d006-7eda-49c6-bd58-3c056cde0006','శ్లోకాలు','Slokas','slokas','శ్లోకాలు, అర్థాలు, పఠన సూచనలు.','#c2410c',6),
  ('2fd5d006-7eda-49c6-bd58-3c056cde0007','మంత్రాలు','Mantras','mantras','మంత్ర జపం, భావం, ఆచరణ.','#0369a1',7),
  ('2fd5d006-7eda-49c6-bd58-3c056cde0008','భజనలు','Bhajans','bhajans','భజన సంప్రదాయం, సంగీత సేవలు.','#be123c',8),
  ('2fd5d006-7eda-49c6-bd58-3c056cde0009','భక్తి పాటలు','Devotional Songs','devotional-songs','కీర్తనలు, సుప్రభాతం, నామసంకీర్తనం.','#4338ca',9),
  ('2fd5d006-7eda-49c6-bd58-3c056cde0010','ఆలయ చరిత్ర','Temple History','temple-history','క్షేత్ర పురాణం, శిల్పకళ.','#854d0e',10),
  ('2fd5d006-7eda-49c6-bd58-3c056cde0011','ఆలయ ఈవెంట్లు','Temple Events','temple-events','ప్రత్యేక సేవలు, హోమాలు.','#0f766e',11),
  ('2fd5d006-7eda-49c6-bd58-3c056cde0012','ఆలయ సమయాలు','Temple Timings','temple-timings','దర్శనం, సేవల సమయాలు.','#b45309',12),
  ('2fd5d006-7eda-49c6-bd58-3c056cde0013','ఆలయ వీడియోలు','Temple Videos','temple-videos','వీడియో కథనాలు, లైవ్ కవరేజ్.','#0e7490',13),
  ('2fd5d006-7eda-49c6-bd58-3c056cde0014','ఫోటో గ్యాలరీ','Photo Gallery','photo-gallery','ఫోటో కథనాలు, ఆలయ అలంకరణలు.','#a21caf',14),
  ('2fd5d006-7eda-49c6-bd58-3c056cde0015','ప్రత్యక్ష దర్శనం','Live Darshan','live-darshan','YouTube ప్రత్యక్ష దర్శనం.','#dc2626',15)
on conflict (id) do update set name = excluded.name, description = excluded.description;

insert into public.tags (id, name, slug)
values
  ('3ed5d006-7eda-49c6-bd58-3c056cde0001','తిరుమల','tirumala'),
  ('3ed5d006-7eda-49c6-bd58-3c056cde0002','శ్రావణం','sravanam'),
  ('3ed5d006-7eda-49c6-bd58-3c056cde0003','లైవ్ దర్శనం','live-darshan'),
  ('3ed5d006-7eda-49c6-bd58-3c056cde0004','వ్రతం','vratam'),
  ('3ed5d006-7eda-49c6-bd58-3c056cde0005','పంచాంగం','panchangam'),
  ('3ed5d006-7eda-49c6-bd58-3c056cde0006','ఆలయ చరిత్ర','temple-history')
on conflict (id) do update set name = excluded.name;

insert into public.articles (
  id, slug, title, subtitle, excerpt, content, hero_image_url, image_alt,
  category_id, status, published_at, reading_time, featured, breaking,
  trending_score, seo_title, seo_description
)
values
  (
    '5fd5d006-7eda-49c6-bd58-3c056cde0001',
    'tirumala-darshan-seva-planning-guide',
    'తిరుమల దర్శనానికి వెళ్లే భక్తులు ముందుగా చూసుకోవాల్సిన ముఖ్య విషయాలు',
    'సమయ నిర్వహణ, టోకెన్ సమాచారం, వసతి, లడ్డూ ప్రసాదం వరకు సమగ్ర మార్గదర్శి',
    'తిరుమల యాత్రను ప్రశాంతంగా పూర్తి చేసుకోవాలనుకునే భక్తులకు దర్శన సమయాలు, అధికారిక బుకింగ్, ప్రయాణ ప్రణాళికపై ఉపయోగకరమైన సూచనలు.',
    '["తిరుమల దర్శనం కోట్లాది భక్తుల జీవితంలో అత్యంత ఆధ్యాత్మిక అనుభూతిగా నిలుస్తుంది.","భక్తులు టికెట్ లేదా టోకెన్ వివరాలను అధికారిక ఛానెల్స్ ద్వారా మాత్రమే ధృవీకరించాలి.","ప్రసాదం, వసతి, రవాణా, మొబైల్ భద్రత, క్యూలైన్ నియమాలు పాటించడం భక్తుని బాధ్యత."]'::jsonb,
    'https://images.unsplash.com/photo-1601058497548-f247dfe349d6?auto=format&fit=crop&w=1600&q=82',
    'ఆలయ గోపురం సమీపంలో భక్తుల దర్శన వాతావరణం',
    '2fd5d006-7eda-49c6-bd58-3c056cde0001',
    'published',
    '2026-08-06T05:30:00Z',
    4,
    true,
    true,
    98,
    'తిరుమల దర్శనం మార్గదర్శి | 8 NEWS Devotional',
    'తిరుమల దర్శనానికి వెళ్లే భక్తుల కోసం సమయాలు, సేవలు, వసతి, భద్రతపై తెలుగు మార్గదర్శి.'
  )
on conflict (id) do update set title = excluded.title, updated_at = now();

insert into public.article_tags (article_id, tag_id)
values
  ('5fd5d006-7eda-49c6-bd58-3c056cde0001','3ed5d006-7eda-49c6-bd58-3c056cde0001'),
  ('5fd5d006-7eda-49c6-bd58-3c056cde0001','3ed5d006-7eda-49c6-bd58-3c056cde0003')
on conflict do nothing;

insert into public.videos (title, description, source, video_url, thumbnail_url, featured)
values
  ('తిరుమల ప్రత్యక్ష దర్శనం', 'అధికారిక ప్రత్యక్ష ప్రసారం లింక్‌ను నిర్వాహకులు నవీకరించాలి.', 'live', 'https://www.youtube.com/watch?v=live_stream', 'https://i.ytimg.com/vi/live_stream/hqdefault.jpg', true),
  ('వరలక్ష్మీ వ్రత పూజా మార్గదర్శి', 'పూజా విధానం వీడియో.', 'youtube', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg', true);

insert into public.panchangam_entries (date, tithi, nakshatram, yoga, karana, sunrise, sunset, rahukalam, yamagandam, festivals, source_note)
values (
  current_date,
  'ఎడిటోరియల్ ధృవీకరణ అవసరం',
  'ఎడిటోరియల్ ధృవీకరణ అవసరం',
  'రోజువారీ నమోదు',
  'రోజువారీ నమోదు',
  '06:01 AM',
  '06:39 PM',
  'స్థానిక కాలమానం ప్రకారం నవీకరించండి',
  'స్థానిక కాలమానం ప్రకారం నవీకరించండి',
  array['ఆలయ డెస్క్ నవీకరించిన పండుగ వివరాలు'],
  'Initial seed. Replace with locally verified Panchangam values.'
)
on conflict (date) do update set updated_at = now();

insert into public.advertisements (placement, provider, slot_id, active)
values
  ('header', 'adsense', '8news-devotional-header', true),
  ('sidebar', 'adsense', '8news-devotional-sidebar', true),
  ('footer', 'adsense', '8news-devotional-footer', true),
  ('inArticle', 'adsense', '8news-devotional-in-article', true),
  ('mobileSticky', 'adsense', '8news-devotional-mobile-sticky', true)
on conflict do nothing;

insert into public.seo (path, title, description, canonical_url)
values
  ('/', '8 NEWS Devotional | తెలుగు భక్తి వార్తల ప్రీమియం వేదిక', 'తెలుగు భక్తి వార్తలు, ఆలయ సమాచారం, పంచాంగం, పండుగలు, ప్రత్యక్ష దర్శనం.', '/'),
  ('/panchangam', 'ఈరోజు పంచాంగం | 8 NEWS Devotional', 'తిథి, నక్షత్రం, రాహుకాలం, యమగండం వివరాలు.', '/panchangam')
on conflict (path) do update set title = excluded.title, description = excluded.description;
