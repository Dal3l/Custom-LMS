-- Payment requests: a teacher pays by the Kaspi QR on the billing page and
-- presses "I've paid" with the plan and period they chose. The admin finds the
-- payment in Kaspi Pay and confirms it (the plan turns on) or rejects it.
--
-- Only the app server (secret key) writes here: the amount is worked out on
-- the server from the plan and period. A teacher reads their own requests.

create table public.payment_requests (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references public.profiles (id) on delete cascade,
  plan text not null check (plan in ('start', 'pro', 'max')),
  months integer not null check (months in (1, 3, 6, 12)),
  -- tenge, as shown to the teacher
  amount integer not null check (amount > 0),
  -- the sender's name as Kaspi shows it, to find the payment
  payer_name text not null check (char_length(payer_name) between 1 and 100),
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'rejected')),
  -- the trial end before 24 hours of access were given while the payment is checked
  -- (null: no such access was given)
  grace_from timestamptz,
  created_at timestamptz not null default now(),
  decided_at timestamptz
);

comment on table public.payment_requests is 'A teacher''s "I''ve paid" requests, confirmed by the admin. Changed only by the server.';

create index payment_requests_teacher_idx on public.payment_requests (teacher_id, created_at desc);
-- at most one request waiting per teacher
create unique index payment_requests_one_pending on public.payment_requests (teacher_id) where status = 'pending';

alter table public.payment_requests enable row level security;

create policy "payment_requests: teacher reads own"
  on public.payment_requests for select
  to authenticated
  using ((select auth.uid()) = teacher_id);

revoke all on public.payment_requests from anon, authenticated;
grant select on public.payment_requests to authenticated;
