create table if not exists divination_methods (
  id uuid primary key default gen_random_uuid(),
  code text not null,
  language text default 'ja',
  name text,
  description text,
  suitable_for text,
  required_inputs text,
  beginner_guide text,
  created_at timestamp with time zone default now(),
  unique (code, language)
);

alter table divination_methods enable row level security;

create policy "Anyone can view divination methods"
on divination_methods for select
using (true);

create index if not exists divination_methods_language_idx on divination_methods(language);

alter table readings add column if not exists divination_method text;
alter table readings add column if not exists reading_type text;
alter table readings add column if not exists result_json jsonb;
alter table readings add column if not exists overall_score integer;
alter table readings add column if not exists report_title text;