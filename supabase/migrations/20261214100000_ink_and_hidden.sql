-- 1) The teacher's drawing on an exercise in a class lesson (pen / marker
--    strokes over a grammar table, say). Every student of the class sees it,
--    live. One row per class and exercise; only the class's teacher writes it.
create table public.class_ink (
  class_id uuid not null references public.classes (id) on delete cascade,
  exercise_id uuid not null references public.exercises (id) on delete cascade,
  -- [{ id, tool, color, width, points: [x, y, ...] }], x and y as shares of the card
  strokes jsonb not null default '[]'
    check (jsonb_typeof(strokes) = 'array' and jsonb_array_length(strokes) <= 300 and pg_column_size(strokes) <= 262144),
  updated_at timestamptz not null default now(),
  primary key (class_id, exercise_id)
);

create trigger class_ink_touch before update on public.class_ink
  for each row execute function public.touch_updated_at();

alter table public.class_ink enable row level security;

create policy "class_ink: teacher and students of the class read" on public.class_ink
  for select to authenticated using (private.teaches_class(class_id) or private.in_class(class_id));
create policy "class_ink: teacher adds" on public.class_ink
  for insert to authenticated with check (private.teaches_class(class_id));
create policy "class_ink: teacher changes" on public.class_ink
  for update to authenticated using (private.teaches_class(class_id)) with check (private.teaches_class(class_id));
create policy "class_ink: teacher removes" on public.class_ink
  for delete to authenticated using (private.teaches_class(class_id));

revoke all on public.class_ink from anon, authenticated;
grant select, delete on public.class_ink to authenticated;
grant insert (class_id, exercise_id, strokes) on public.class_ink to authenticated;
grant update (strokes) on public.class_ink to authenticated;

alter publication supabase_realtime add table public.class_ink;

-- 2) Exercises the teacher hid from the students in this class lesson.
alter table public.class_lessons
  add column hidden uuid[] not null default '{}' check (cardinality(hidden) <= 500);
grant update (hidden) on public.class_lessons to authenticated;
