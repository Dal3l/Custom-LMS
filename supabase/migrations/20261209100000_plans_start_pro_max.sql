-- New plan names: Small / Medium / Large → Start / Pro / Max (different student
-- limits and features are in the app's code). No paid subscriptions exist yet,
-- but any old names are renamed anyway.
alter table public.subscriptions drop constraint subscriptions_plan_check;
update public.subscriptions
  set plan = case plan when 'small' then 'start' when 'medium' then 'pro' when 'large' then 'max' else plan end
  where plan in ('small', 'medium', 'large');
alter table public.subscriptions
  add constraint subscriptions_plan_check check (plan in ('trial', 'start', 'pro', 'max'));
