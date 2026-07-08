create table if not exists compatibility_readings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  name text,
  birth_date date,
  birth_time text,
  gender text,
  partner_name text,
  partner_birth_date date,
  partner_birth_time text,
  partner_gender text,
  relationship_status text,
  question text,
  divination_method text,
  output_language text,
  result_json jsonb,
  overall_score integer,
  created_at timestamp with time zone default now()
);

alter table compatibility_readings enable row level security;

create policy "Users can view own compatibility readings"
on compatibility_readings for select
using (auth.uid() = user_id);

create policy "Users can insert own compatibility readings"
on compatibility_readings for insert
with check (auth.uid() = user_id);

create policy "Users can delete own compatibility readings"
on compatibility_readings for delete
using (auth.uid() = user_id);

create index if not exists compatibility_readings_user_id_idx on compatibility_readings(user_id);
