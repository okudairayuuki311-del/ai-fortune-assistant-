create table if not exists fortune_calendar_results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  birth_date date,
  gender text,
  divination_method text,
  fortune_type text,
  target_date date,
  target_month integer,
  target_year integer,
  output_language text,
  result_json jsonb,
  created_at timestamp with time zone default now()
);

alter table fortune_calendar_results enable row level security;

create policy "Users can view own calendar results"
on fortune_calendar_results for select
using (auth.uid() = user_id);

create policy "Users can insert own calendar results"
on fortune_calendar_results for insert
with check (auth.uid() = user_id);

create policy "Users can delete own calendar results"
on fortune_calendar_results for delete
using (auth.uid() = user_id);

create index if not exists fortune_calendar_results_user_id_idx on fortune_calendar_results(user_id);
