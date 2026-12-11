-- Run in the Supabase SQL Editor for new or existing installations.
begin;
-- Supabase Auth stores registered accounts in auth.users; this table stores sessions.
create table if not exists public.practice_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  topic_id text not null default '',
  topic_title text not null,
  topic_prompt text not null default '',
  topic_category text not null default '',
  topic_difficulty text not null default '',
  transcript text not null default '',
  duration_seconds integer not null default 0 check (duration_seconds >= 0),
  created_at timestamptz not null default now()
);

create index if not exists practice_sessions_user_created_idx
  on public.practice_sessions (user_id, created_at desc);

alter table public.practice_sessions enable row level security;

drop policy if exists "Users can read their own practice sessions" on public.practice_sessions;
create policy "Users can read their own practice sessions"
  on public.practice_sessions for select to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Users can save their own practice sessions" on public.practice_sessions;
create policy "Users can save their own practice sessions"
  on public.practice_sessions for insert to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can delete their own practice sessions" on public.practice_sessions;
create policy "Users can delete their own practice sessions"
  on public.practice_sessions for delete to authenticated
  using ((select auth.uid()) = user_id);

grant select, insert, delete on public.practice_sessions to authenticated;

-- Keep per-user Gemini usage bounded without exposing the counter table.
create table if not exists public.ai_coaching_usage (
  user_id uuid not null references auth.users (id) on delete cascade,
  usage_date date not null,
  request_count integer not null default 1 check (request_count between 1 and 5),
  primary key (user_id, usage_date)
);

alter table public.ai_coaching_usage enable row level security;
revoke all on public.ai_coaching_usage from anon, authenticated;

-- A shared sequence keeps model selection alternating across function instances
-- and across users. The function advances it only for allowed requests.
create table if not exists public.ai_coaching_rotation (
  id boolean primary key default true check (id),
  sequence_number bigint not null default 0 check (sequence_number >= 0)
);

insert into public.ai_coaching_rotation (id, sequence_number)
values (true, 0)
on conflict (id) do nothing;

alter table public.ai_coaching_rotation enable row level security;
revoke all on public.ai_coaching_rotation from anon, authenticated;

drop function if exists public.claim_ai_coaching_request();
create function public.claim_ai_coaching_request()
returns bigint
language plpgsql
security definer
set search_path = ''
as $function$
declare
  requesting_user uuid := (select auth.uid());
  new_count integer;
  next_rotation bigint;
begin
  if requesting_user is null then
    return 0;
  end if;

  insert into public.ai_coaching_usage (user_id, usage_date, request_count)
  values (requesting_user, (now() at time zone 'utc')::date, 1)
  on conflict (user_id, usage_date) do update
    set request_count = public.ai_coaching_usage.request_count + 1
    where public.ai_coaching_usage.request_count < 5
  returning request_count into new_count;

  if new_count is null then
    return 0;
  end if;

  update public.ai_coaching_rotation
    set sequence_number = sequence_number + 1
    where id = true
    returning sequence_number into next_rotation;

  return next_rotation;
end;
$function$;

revoke all on function public.claim_ai_coaching_request() from public, anon;
grant execute on function public.claim_ai_coaching_request() to authenticated;

-- Keep short-lived live-transcription token issuance bounded per account.
create table if not exists public.gemini_transcription_token_usage (
  user_id uuid not null references auth.users (id) on delete cascade,
  usage_date date not null,
  request_count integer not null default 1 check (request_count between 1 and 20),
  primary key (user_id, usage_date)
);

alter table public.gemini_transcription_token_usage enable row level security;
revoke all on public.gemini_transcription_token_usage from anon, authenticated;

drop function if exists public.claim_gemini_transcription_token();
create function public.claim_gemini_transcription_token()
returns boolean
language plpgsql
security definer
set search_path = ''
as $function$
declare
  requesting_user uuid := (select auth.uid());
  new_count integer;
begin
  if requesting_user is null then
    return false;
  end if;

  insert into public.gemini_transcription_token_usage (user_id, usage_date, request_count)
  values (requesting_user, (now() at time zone 'utc')::date, 1)
  on conflict (user_id, usage_date) do update
    set request_count = public.gemini_transcription_token_usage.request_count + 1
    where public.gemini_transcription_token_usage.request_count < 20
  returning request_count into new_count;

  return new_count is not null;
end;
$function$;

revoke all on function public.claim_gemini_transcription_token() from public, anon;
grant execute on function public.claim_gemini_transcription_token() to authenticated;

-- Reliability upgrade: run this complete file against existing installations.
-- No transcript or history rows are removed. Failure refunds require server-only
-- RPCs; never expose SUPABASE_SERVICE_ROLE_KEY to browser code.
alter table public.ai_coaching_usage
  drop constraint if exists ai_coaching_usage_request_count_check;
alter table public.ai_coaching_usage
  add constraint ai_coaching_usage_request_count_check check (request_count between 0 and 5);

alter table public.practice_sessions
  add column if not exists metrics jsonb,
  add column if not exists metrics_version integer not null default 1,
  add column if not exists ai_evaluation jsonb;

drop policy if exists "Users can update their own evaluation" on public.practice_sessions;
create policy "Users can update their own evaluation"
  on public.practice_sessions for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
grant update (ai_evaluation) on public.practice_sessions to authenticated;

-- The old claim RPC is no longer used by the application. Deny direct claims
-- so users cannot consume rotation/quota independently of a reservation.
revoke all on function public.claim_ai_coaching_request() from public, anon, authenticated;

create table if not exists public.ai_coaching_requests (
  user_id uuid not null references auth.users (id) on delete cascade,
  request_id uuid not null,
  fingerprint text not null,
  status text not null check (status in ('pending', 'succeeded', 'failed')),
  usage_date date not null,
  updated_at timestamptz not null default now(),
  result jsonb,
  primary key (user_id, request_id)
);
alter table public.ai_coaching_requests enable row level security;
revoke all on public.ai_coaching_requests from public, anon, authenticated;
grant all on public.ai_coaching_requests to service_role;

create or replace function public.reserve_ai_coaching_request(
  p_user_id uuid, p_request_id uuid, p_fingerprint text
) returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  existing public.ai_coaching_requests%rowtype;
  inserted integer;
  allowed integer;
  next_rotation bigint;
  today date := (now() at time zone 'utc')::date;
begin
  insert into public.ai_coaching_requests
    (user_id, request_id, fingerprint, status, usage_date)
  values (p_user_id, p_request_id, p_fingerprint, 'pending', today)
  on conflict do nothing;
  get diagnostics inserted = row_count;

  select * into existing from public.ai_coaching_requests
    where user_id = p_user_id and request_id = p_request_id for update;
  if existing.fingerprint <> p_fingerprint then
    return jsonb_build_object('status', 'conflict');
  end if;
  if inserted = 0 then
    if existing.status = 'succeeded' then
      return jsonb_build_object('status', 'cached', 'result', existing.result);
    end if;
    if existing.status = 'pending' and existing.updated_at > now() - interval '2 minutes' then
      return jsonb_build_object('status', 'pending');
    end if;
    if existing.status = 'pending' then
      update public.ai_coaching_usage
        set request_count = greatest(0, request_count - 1)
        where user_id = p_user_id and usage_date = existing.usage_date;
    end if;
  end if;

  insert into public.ai_coaching_usage (user_id, usage_date, request_count)
  values (p_user_id, today, 1)
  on conflict (user_id, usage_date) do update
    set request_count = public.ai_coaching_usage.request_count + 1
    where public.ai_coaching_usage.request_count < 5
  returning request_count into allowed;
  if allowed is null then
    update public.ai_coaching_requests set status = 'failed', updated_at = now()
      where user_id = p_user_id and request_id = p_request_id;
    return jsonb_build_object('status', 'limited');
  end if;

  update public.ai_coaching_rotation set sequence_number = sequence_number + 1
    where id = true returning sequence_number into next_rotation;
  update public.ai_coaching_requests
    set status = 'pending', updated_at = now(), usage_date = today, result = null
    where user_id = p_user_id and request_id = p_request_id;
  return jsonb_build_object('status', 'reserved', 'rotation', next_rotation);
end;
$function$;

create or replace function public.finish_ai_coaching_request(
  p_user_id uuid, p_request_id uuid, p_result jsonb
) returns void
language plpgsql
security definer
set search_path = ''
as $function$
declare
  existing public.ai_coaching_requests%rowtype;
begin
  select * into existing from public.ai_coaching_requests
    where user_id = p_user_id and request_id = p_request_id for update;
  if not found or existing.status <> 'pending' then return; end if;
  if p_result is null then
    update public.ai_coaching_usage set request_count = greatest(0, request_count - 1)
      where user_id = p_user_id and usage_date = existing.usage_date;
  end if;
  update public.ai_coaching_requests
    set status = case when p_result is null then 'failed' else 'succeeded' end,
        result = p_result, updated_at = now()
    where user_id = p_user_id and request_id = p_request_id;
end;
$function$;

revoke all on function public.reserve_ai_coaching_request(uuid, uuid, text) from public, anon, authenticated;
revoke all on function public.finish_ai_coaching_request(uuid, uuid, jsonb) from public, anon, authenticated;
grant execute on function public.reserve_ai_coaching_request(uuid, uuid, text) to service_role;
grant execute on function public.finish_ai_coaching_request(uuid, uuid, jsonb) to service_role;

-- Guests use a salted hash of the trusted client IP for daily provider limits.
-- The raw IP is never written to the database.
create table if not exists public.ai_guest_usage (
  guest_hash text not null check (guest_hash ~ '^[0-9a-f]{64}$'),
  usage_date date not null,
  coaching_count integer not null default 0 check (coaching_count between 0 and 5),
  gemini_live_count integer not null default 0 check (gemini_live_count between 0 and 20),
  groq_transcription_count integer not null default 0 check (groq_transcription_count between 0 and 5),
  primary key (guest_hash, usage_date)
);
alter table public.ai_guest_usage enable row level security;
revoke all on public.ai_guest_usage from public, anon, authenticated;
grant all on public.ai_guest_usage to service_role;

create table if not exists public.ai_guest_coaching_requests (
  guest_hash text not null check (guest_hash ~ '^[0-9a-f]{64}$'),
  request_id uuid not null,
  fingerprint text not null,
  status text not null check (status in ('pending', 'succeeded', 'failed')),
  usage_date date not null,
  updated_at timestamptz not null default now(),
  result jsonb,
  primary key (guest_hash, request_id)
);
alter table public.ai_guest_coaching_requests enable row level security;
revoke all on public.ai_guest_coaching_requests from public, anon, authenticated;
grant all on public.ai_guest_coaching_requests to service_role;

create or replace function public.claim_guest_provider_usage(
  p_guest_hash text, p_provider text, p_daily_limit integer
) returns boolean
language plpgsql
security definer
set search_path = ''
as $function$
declare
  allowed integer;
  today date := (now() at time zone 'utc')::date;
begin
  if p_guest_hash !~ '^[0-9a-f]{64}$'
    or p_provider not in ('gemini_live', 'groq_transcription')
    or p_daily_limit not between 1 and 20 then
    return false;
  end if;

  insert into public.ai_guest_usage (guest_hash, usage_date)
  values (p_guest_hash, today)
  on conflict (guest_hash, usage_date) do nothing;

  if p_provider = 'gemini_live' then
    update public.ai_guest_usage
      set gemini_live_count = gemini_live_count + 1
      where guest_hash = p_guest_hash and usage_date = today
        and gemini_live_count < p_daily_limit
      returning gemini_live_count into allowed;
  else
    update public.ai_guest_usage
      set groq_transcription_count = groq_transcription_count + 1
      where guest_hash = p_guest_hash and usage_date = today
        and groq_transcription_count < p_daily_limit
      returning groq_transcription_count into allowed;
  end if;
  return allowed is not null;
end;
$function$;

create or replace function public.reserve_guest_ai_coaching_request(
  p_guest_hash text, p_request_id uuid, p_fingerprint text
) returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  existing public.ai_guest_coaching_requests%rowtype;
  inserted integer;
  allowed integer;
  next_rotation bigint;
  today date := (now() at time zone 'utc')::date;
begin
  if p_guest_hash !~ '^[0-9a-f]{64}$' then
    return jsonb_build_object('status', 'limited');
  end if;

  delete from public.ai_guest_coaching_requests where usage_date < today - 30;
  delete from public.ai_guest_usage where usage_date < today - 30;

  insert into public.ai_guest_coaching_requests
    (guest_hash, request_id, fingerprint, status, usage_date)
  values (p_guest_hash, p_request_id, p_fingerprint, 'pending', today)
  on conflict do nothing;
  get diagnostics inserted = row_count;

  select * into existing from public.ai_guest_coaching_requests
    where guest_hash = p_guest_hash and request_id = p_request_id for update;
  if existing.fingerprint <> p_fingerprint then
    return jsonb_build_object('status', 'conflict');
  end if;
  if inserted = 0 then
    if existing.status = 'succeeded' then
      return jsonb_build_object('status', 'cached', 'result', existing.result);
    end if;
    if existing.status = 'pending' and existing.updated_at > now() - interval '2 minutes' then
      return jsonb_build_object('status', 'pending');
    end if;
    if existing.status = 'pending' then
      update public.ai_guest_usage
        set coaching_count = greatest(0, coaching_count - 1)
        where guest_hash = p_guest_hash and usage_date = existing.usage_date;
    end if;
  end if;

  insert into public.ai_guest_usage (guest_hash, usage_date, coaching_count)
  values (p_guest_hash, today, 1)
  on conflict (guest_hash, usage_date) do update
    set coaching_count = public.ai_guest_usage.coaching_count + 1
    where public.ai_guest_usage.coaching_count < 5
  returning coaching_count into allowed;
  if allowed is null then
    update public.ai_guest_coaching_requests set status = 'failed', updated_at = now()
      where guest_hash = p_guest_hash and request_id = p_request_id;
    return jsonb_build_object('status', 'limited');
  end if;

  update public.ai_coaching_rotation set sequence_number = sequence_number + 1
    where id = true returning sequence_number into next_rotation;
  update public.ai_guest_coaching_requests
    set status = 'pending', updated_at = now(), usage_date = today, result = null
    where guest_hash = p_guest_hash and request_id = p_request_id;
  return jsonb_build_object('status', 'reserved', 'rotation', next_rotation);
end;
$function$;

create or replace function public.finish_guest_ai_coaching_request(
  p_guest_hash text, p_request_id uuid, p_result jsonb
) returns void
language plpgsql
security definer
set search_path = ''
as $function$
declare
  existing public.ai_guest_coaching_requests%rowtype;
begin
  select * into existing from public.ai_guest_coaching_requests
    where guest_hash = p_guest_hash and request_id = p_request_id for update;
  if not found or existing.status <> 'pending' then return; end if;
  if p_result is null then
    update public.ai_guest_usage
      set coaching_count = greatest(0, coaching_count - 1)
      where guest_hash = p_guest_hash and usage_date = existing.usage_date;
  end if;
  update public.ai_guest_coaching_requests
    set status = case when p_result is null then 'failed' else 'succeeded' end,
        result = p_result, updated_at = now()
    where guest_hash = p_guest_hash and request_id = p_request_id;
end;
$function$;

revoke all on function public.claim_guest_provider_usage(text, text, integer) from public, anon, authenticated;
revoke all on function public.reserve_guest_ai_coaching_request(text, uuid, text) from public, anon, authenticated;
revoke all on function public.finish_guest_ai_coaching_request(text, uuid, jsonb) from public, anon, authenticated;
grant execute on function public.claim_guest_provider_usage(text, text, integer) to service_role;
grant execute on function public.reserve_guest_ai_coaching_request(text, uuid, text) to service_role;
grant execute on function public.finish_guest_ai_coaching_request(text, uuid, jsonb) to service_role;
commit;

-- Ask Supabase's API to reload its schema cache so new columns and functions
-- are available immediately instead of failing with "schema cache" errors.
notify pgrst, 'reload schema';
