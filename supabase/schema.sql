-- Meu Treino: esquema inicial multiusuário para Supabase.
-- Execute no SQL Editor do seu projeto Supabase.
create extension if not exists pgcrypto;

create table if not exists public.training_plans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null default 'Meu programa',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.training_days (
  id uuid primary key default gen_random_uuid(),
  plan_id uuid not null references public.training_plans(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  day_order integer not null default 1,
  name text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.exercises (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  training_day_id uuid not null references public.training_days(id) on delete cascade,
  musclewiki_id text,
  name text not null,
  muscle_group text,
  equipment text,
  sets integer not null default 3 check (sets > 0),
  reps text not null default '10–12',
  load text,
  rest text default '60 s',
  notes text,
  sort_order integer not null default 1,
  created_at timestamptz not null default now()
);

create table if not exists public.exercise_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  exercise_id uuid not null references public.exercises(id) on delete cascade,
  completed_at timestamptz not null default now(),
  sets_completed integer,
  reps_completed text,
  load_used text,
  notes text
);

create table if not exists public.user_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  plan_tier text not null default 'free' check (plan_tier in ('free','premium')),
  created_at timestamptz not null default now()
);

alter table public.training_plans enable row level security;
alter table public.training_days enable row level security;
alter table public.exercises enable row level security;
alter table public.exercise_logs enable row level security;
alter table public.user_profiles enable row level security;

create policy "Users manage their own plans" on public.training_plans
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage their own days" on public.training_days
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage their own exercises" on public.exercises
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage their own logs" on public.exercise_logs
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage their own profile" on public.user_profiles
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create index if not exists training_days_plan_id_idx on public.training_days(plan_id);
create index if not exists exercises_day_id_idx on public.exercises(training_day_id);
create index if not exists exercise_logs_user_date_idx on public.exercise_logs(user_id, completed_at desc);
