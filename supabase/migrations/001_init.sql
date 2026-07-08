create table if not exists users_profile (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade unique,
  ui_language text default 'vi',
  output_language text default 'vi',
  display_name text,
  business_name text,
  plan text default 'free',
  monthly_generation_limit integer default 30,
  monthly_generation_count integer default 0,
  usage_month text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

create table if not exists readings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  customer_name text,
  birth_date date,
  gender text,
  category text,
  question text,
  tone text,
  output_language text default 'vi',
  partner_birth_date date,
  partner_gender text,
  relationship_status text,
  contact_frequency text,
  current_problem text,
  desired_future text,
  reading_text text,
  social_post_text text,
  reply_text text,
  created_at timestamp with time zone default now()
);

create table if not exists dictionary_terms (
  id uuid primary key default gen_random_uuid(),
  language text default 'vi',
  term text,
  category text,
  simple_explanation text,
  usage_example text,
  customer_friendly_phrase text,
  created_at timestamp with time zone default now()
);

create table if not exists reading_templates (
  id uuid primary key default gen_random_uuid(),
  language text default 'vi',
  category text,
  title text,
  template_text text,
  created_at timestamp with time zone default now()
);

create table if not exists guide_contents (
  id uuid primary key default gen_random_uuid(),
  language text default 'vi',
  category text,
  title text,
  content text,
  questions_to_ask text,
  caution_points text,
  created_at timestamp with time zone default now()
);

create table if not exists social_post_templates (
  id uuid primary key default gen_random_uuid(),
  language text default 'vi',
  platform text,
  category text,
  title text,
  template_text text,
  created_at timestamp with time zone default now()
);

alter table users_profile enable row level security;
alter table readings enable row level security;
alter table dictionary_terms enable row level security;
alter table reading_templates enable row level security;
alter table guide_contents enable row level security;
alter table social_post_templates enable row level security;

create policy "Users can view own profile"
on users_profile for select
using (auth.uid() = user_id);

create policy "Users can insert own profile"
on users_profile for insert
with check (auth.uid() = user_id);

create policy "Users can update own profile"
on users_profile for update
using (auth.uid() = user_id);

create policy "Users can view own readings"
on readings for select
using (auth.uid() = user_id);

create policy "Users can insert own readings"
on readings for insert
with check (auth.uid() = user_id);

create policy "Users can update own readings"
on readings for update
using (auth.uid() = user_id);

create policy "Users can delete own readings"
on readings for delete
using (auth.uid() = user_id);

create policy "Anyone can view dictionary terms"
on dictionary_terms for select
using (true);

create policy "Anyone can view reading templates"
on reading_templates for select
using (true);

create policy "Anyone can view guide contents"
on guide_contents for select
using (true);

create policy "Anyone can view social post templates"
on social_post_templates for select
using (true);

create index if not exists readings_user_id_idx on readings(user_id);
create index if not exists dictionary_terms_language_idx on dictionary_terms(language);
create index if not exists reading_templates_language_category_idx on reading_templates(language, category);
create index if not exists guide_contents_language_category_idx on guide_contents(language, category);
create index if not exists social_post_templates_language_platform_idx on social_post_templates(language, platform);
