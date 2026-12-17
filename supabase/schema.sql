-- ModelHarbor schema. Run once in Supabase → SQL Editor. Safe to re-run.
create extension if not exists pgcrypto;

-- ───────────── profiles ─────────────
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text, full_name text, company text,
  created_at timestamptz not null default now()
);
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', ''))
  on conflict (id) do nothing;
  insert into public.notifications (user_id, title, body)
  values (new.id, 'Welcome to ModelHarbor', 'Create an API key and try a model in the Playground.');
  return new;
end $$;

-- ───────────── organizations ─────────────
create table if not exists public.organizations (
  id uuid primary key default gen_random_uuid(), name text not null check (char_length(name) between 1 and 80),
  owner_id uuid not null references auth.users(id) on delete cascade, created_at timestamptz not null default now()
);
create table if not exists public.org_members (
  org_id uuid references public.organizations(id) on delete cascade, user_id uuid references auth.users(id) on delete cascade,
  role text not null default 'member', primary key (org_id, user_id)
);

-- ───────────── api keys / usage ─────────────
create table if not exists public.api_keys (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 60), prefix text not null, key_hash text not null unique,
  created_at timestamptz not null default now(), last_used_at timestamptz, revoked_at timestamptz
);
create table if not exists public.usage_events (
  id bigint generated always as identity primary key, user_id uuid not null references auth.users(id) on delete cascade,
  api_key_id uuid references public.api_keys(id) on delete set null,
  source text not null default 'playground', endpoint text not null default 'chat.completions', model text not null,
  prompt_tokens int not null default 0, completion_tokens int not null default 0, cost_usd numeric(12,6) not null default 0,
  status int not null default 200, latency_ms int, created_at timestamptz not null default now()
);
create index if not exists usage_user_time on public.usage_events (user_id, created_at desc);

-- ───────────── billing ─────────────
create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  plan text not null check (plan in ('starter','growth','scale')), status text not null default 'active',
  amount_cents int, stripe_session_id text unique, stripe_customer text, created_at timestamptz not null default now()
);

-- ───────────── product data ─────────────
create table if not exists public.chats (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  title text not null default 'New chat', model text not null, messages jsonb not null default '[]', updated_at timestamptz not null default now()
);
create table if not exists public.fine_tune_jobs (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  name text not null, base_model text not null, method text not null check (method in ('sft','dpo')),
  dataset_path text not null, epochs int not null default 3 check (epochs between 1 and 20), learning_rate numeric not null default 0.00002,
  status text not null default 'queued', note text, created_at timestamptz not null default now()
);
create table if not exists public.batch_jobs (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  model text not null, input_path text not null, total_requests int not null default 0,
  completed_requests int not null default 0, failed_requests int not null default 0, output_path text, error text,
  status text not null default 'queued', created_at timestamptz not null default now()
);
create table if not exists public.cluster_requests (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  gpu text not null, gpu_count int not null check (gpu_count between 1 and 10000), duration_days int not null check (duration_days between 1 and 1095),
  preemptible boolean not null default false, notes text, status text not null default 'pending', created_at timestamptz not null default now()
);
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  title text not null, body text, read boolean not null default false, created_at timestamptz not null default now()
);
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120), email text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' and char_length(email) <= 200),
  company text check (char_length(company) <= 160), topic text check (char_length(topic) <= 80),
  message text not null check (char_length(message) between 5 and 4000), created_at timestamptz not null default now()
);

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- ───────────── Row Level Security ─────────────
alter table public.profiles enable row level security;          alter table public.organizations enable row level security;
alter table public.org_members enable row level security;       alter table public.api_keys enable row level security;
alter table public.usage_events enable row level security;      alter table public.subscriptions enable row level security;
alter table public.chats enable row level security;             alter table public.fine_tune_jobs enable row level security;
alter table public.batch_jobs enable row level security;        alter table public.cluster_requests enable row level security;
alter table public.notifications enable row level security;     alter table public.contact_messages enable row level security;

do $$ declare t text; begin
  foreach t in array array['api_keys','chats','fine_tune_jobs','batch_jobs','cluster_requests'] loop
    execute format('drop policy if exists "own rows" on public.%I', t);
    execute format('create policy "own rows" on public.%I for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid())', t);
  end loop;
end $$;
drop policy if exists "read own profile" on public.profiles;   create policy "read own profile" on public.profiles for select to authenticated using (id = auth.uid());
drop policy if exists "update own profile" on public.profiles; create policy "update own profile" on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());
drop policy if exists "read own usage" on public.usage_events; create policy "read own usage" on public.usage_events for select to authenticated using (user_id = auth.uid());
drop policy if exists "insert own usage" on public.usage_events; create policy "insert own usage" on public.usage_events for insert to authenticated with check (user_id = auth.uid());
drop policy if exists "read own subs" on public.subscriptions; create policy "read own subs" on public.subscriptions for select to authenticated using (user_id = auth.uid());   -- writes: service role only (verified webhook)
drop policy if exists "read own notifications" on public.notifications; create policy "read own notifications" on public.notifications for select to authenticated using (user_id = auth.uid());
drop policy if exists "update own notifications" on public.notifications; create policy "update own notifications" on public.notifications for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
drop policy if exists "own orgs" on public.organizations; create policy "own orgs" on public.organizations for all to authenticated using (owner_id = auth.uid()) with check (owner_id = auth.uid());
drop policy if exists "member rows" on public.org_members; create policy "member rows" on public.org_members for select to authenticated using (user_id = auth.uid() or exists (select 1 from public.organizations o where o.id = org_id and o.owner_id = auth.uid()));
drop policy if exists "public contact insert" on public.contact_messages; create policy "public contact insert" on public.contact_messages for insert to anon, authenticated with check (true);
-- contact_messages has no select policy: only the service role (admin page) can read it.

-- ───────────── Public API support (called with the anon key, authorised by key hash) ─────────────
create or replace function public.plan_of(p_user uuid) returns text language sql stable security definer set search_path = public as $$
  select coalesce((select plan from public.subscriptions where user_id = p_user and status = 'active' order by created_at desc limit 1), 'free')
$$;
create or replace function public.verify_api_key(p_hash text)
returns table (user_id uuid, key_id uuid, plan text, month_spend numeric, recent_requests int)
language plpgsql security definer set search_path = public as $$
declare k public.api_keys;
begin
  select * into k from public.api_keys where key_hash = p_hash and revoked_at is null;
  if not found then return; end if;
  update public.api_keys set last_used_at = now() where id = k.id;
  return query select k.user_id, k.id, public.plan_of(k.user_id),
    coalesce((select sum(cost_usd) from public.usage_events u where u.user_id = k.user_id and u.created_at >= date_trunc('month', now())), 0),
    (select count(*)::int from public.usage_events u where u.api_key_id = k.id and u.created_at > now() - interval '1 minute');
end $$;
create or replace function public.log_api_usage(p_hash text, p_model text, p_pt int, p_ct int, p_cost numeric, p_status int, p_latency int)
returns void language plpgsql security definer set search_path = public as $$
declare k public.api_keys;
begin
  select * into k from public.api_keys where key_hash = p_hash and revoked_at is null;
  if not found then return; end if;
  insert into public.usage_events (user_id, api_key_id, source, model, prompt_tokens, completion_tokens, cost_usd, status, latency_ms)
  values (k.user_id, k.id, 'api', left(p_model, 120), greatest(p_pt,0), greatest(p_ct,0), greatest(p_cost,0), p_status, p_latency);
end $$;
revoke all on function public.verify_api_key(text), public.log_api_usage(text,text,int,int,numeric,int,int) from public;
grant execute on function public.verify_api_key(text), public.log_api_usage(text,text,int,int,numeric,int,int) to anon, authenticated;
create or replace function public.my_plan() returns text language sql stable security definer set search_path = public as $$ select public.plan_of(auth.uid()) $$;
create or replace function public.my_month_spend() returns numeric language sql stable security invoker set search_path = public as $$
  select coalesce(sum(cost_usd), 0) from public.usage_events where user_id = auth.uid() and created_at >= date_trunc('month', now()) $$;
revoke all on function public.plan_of(uuid) from public, anon, authenticated;
grant execute on function public.my_plan(), public.my_month_spend() to authenticated;

-- ───────────── Storage: private "datasets" bucket, one folder per user ─────────────
insert into storage.buckets (id, name, public, file_size_limit) values ('datasets', 'datasets', false, 52428800) on conflict (id) do nothing;
drop policy if exists "datasets read own" on storage.objects;   create policy "datasets read own" on storage.objects for select to authenticated using (bucket_id = 'datasets' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "datasets write own" on storage.objects;  create policy "datasets write own" on storage.objects for insert to authenticated with check (bucket_id = 'datasets' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "datasets delete own" on storage.objects; create policy "datasets delete own" on storage.objects for delete to authenticated using (bucket_id = 'datasets' and (storage.foldername(name))[1] = auth.uid()::text);
