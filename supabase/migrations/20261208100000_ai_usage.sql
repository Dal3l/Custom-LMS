-- AI lesson generation: one row per request, to keep a daily limit per teacher
-- (the AI service has a cost and daily quotas). The server writes the rows with
-- the secret key; a teacher may read only their own rows (e.g. "3 of 20 today").
create table public.ai_usage (
  id bigint generated always as identity primary key,
  teacher_id uuid not null references public.profiles (id) on delete cascade,
  kind text not null check (kind in ('generate', 'import')),
  created_at timestamptz not null default now()
);
create index ai_usage_teacher_time on public.ai_usage (teacher_id, created_at desc);

alter table public.ai_usage enable row level security;
revoke all on public.ai_usage from anon, authenticated;
grant select on public.ai_usage to authenticated;

-- Teachers see their own requests; students and others see nothing.
create policy "ai_usage: teacher reads own" on public.ai_usage
  for select to authenticated
  using (teacher_id = (select auth.uid()));
-- No insert / update / delete policies: only the server (secret key) writes.
