-- When a teacher was last on the platform, and what counts as their latest work.
-- 1) user_activity.last_seen_at: the app calls touch_last_seen() while a page is open
--    (at most once every 5 minutes; the database ignores calls closer than that),
--    so a teacher who keeps the same lesson open all week is still seen every day.
-- 2) admin_teacher_activity() gets lastSeen and lastTeaching (lessons, answers in
--    a lesson, drawing and highlights, homework given or checked, words, chat),
--    and lastActive also takes lastSeen into account.

-- Private: RLS on, no policies — nobody reads or writes it directly (not
-- students, not other teachers); only touch_last_seen() and the admin function.
create table public.user_activity (
  user_id uuid primary key references public.profiles (id) on delete cascade,
  last_seen_at timestamptz not null default now()
);
alter table public.user_activity enable row level security;
revoke all on public.user_activity from anon, authenticated;

-- A user marks only themselves, and only the time.
create or replace function public.touch_last_seen()
returns void
language sql
volatile
security definer
set search_path = ''
as $$
  insert into public.user_activity (user_id, last_seen_at)
  select auth.uid(), now() where auth.uid() is not null
  on conflict (user_id) do update set last_seen_at = excluded.last_seen_at
   where public.user_activity.last_seen_at < now() - interval '5 minutes';
$$;

revoke execute on function public.touch_last_seen() from public, anon;
grant execute on function public.touch_last_seen() to authenticated;

create or replace function public.admin_teacher_activity()
returns table (teacher_id uuid, stats jsonb)
language sql
stable
security definer
set search_path = ''
as $$
  with t as (select s.teacher_id as id from public.subscriptions s),
  cls as (select c.id, c.teacher_id from public.classes c),
  cl as (
    select c.teacher_id, l.status, l.opened_at, l.finished_at
    from public.class_lessons l join cls c on c.id = l.class_id
  ),
  hw as (
    select c.teacher_id, h.id, h.created_at
    from public.homeworks h join cls c on c.id = h.class_id
  ),
  own as (
    select co.owner_id, co.id, co.updated_at
    from public.courses co where not co.is_library
  ),
  ts as (
    select x.teacher_id, x.student_id, u.last_sign_in_at
    from public.teacher_students x left join auth.users u on u.id = x.student_id
  )
  select t.id,
    jsonb_build_object(
      'classes', (select count(*) from cls where cls.teacher_id = t.id),
      'firstClassId', (select c.id from public.classes c where c.teacher_id = t.id order by c.created_at limit 1),
      'members', (select count(distinct m.student_id) from public.class_members m join cls c on c.id = m.class_id where c.teacher_id = t.id),
      'lessonsOpened', (select count(*) from cl where cl.teacher_id = t.id),
      'homeworks', (select count(*) from hw where hw.teacher_id = t.id),
      'aiRequests', (select count(*) from public.ai_usage a where a.teacher_id = t.id),
      'lastActive', greatest(
        (select u.last_seen_at from public.user_activity u where u.user_id = t.id),
        (select max(greatest(cl.opened_at, cl.finished_at)) from cl where cl.teacher_id = t.id),
        (select max(hw.created_at) from hw where hw.teacher_id = t.id),
        (select max(own.updated_at) from own where own.owner_id = t.id),
        (select max(m.created_at) from public.chat_messages m where m.author_id = t.id),
        (select max(a.created_at) from public.ai_usage a where a.teacher_id = t.id)
      ),
      'lastSeen', (select u.last_seen_at from public.user_activity u where u.user_id = t.id),
      -- the latest real work with students: lessons, answers in a lesson, drawing
      -- and highlights, homework given or checked, words added, chat
      'lastTeaching', greatest(
        (select max(greatest(cl.opened_at, cl.finished_at)) from cl where cl.teacher_id = t.id),
        (select max(a.updated_at) from public.class_answers a join cls c on c.id = a.class_id where c.teacher_id = t.id),
        (select max(k.updated_at) from public.class_marks k join cls c on c.id = k.class_id where c.teacher_id = t.id),
        (select max(i.updated_at) from public.class_ink i join cls c on c.id = i.class_id where c.teacher_id = t.id),
        (select max(hw.created_at) from hw where hw.teacher_id = t.id),
        (select max(s.reviewed_at) from public.homework_students s join hw on hw.id = s.homework_id where hw.teacher_id = t.id),
        (select max(v.created_at) from public.vocabulary v where v.added_by = t.id and v.student_id <> t.id),
        (select max(m.created_at) from public.chat_messages m join cls c on c.id = m.class_id where c.teacher_id = t.id and m.deleted_at is null)
      ),
      'lastLesson', (select max(cl.opened_at) from cl where cl.teacher_id = t.id),
      'lessonsFinished', (select count(*) from cl where cl.teacher_id = t.id and cl.finished_at is not null),
      'liveNow', (select count(*) from cl where cl.teacher_id = t.id and cl.status = 'live'),
      'lessons7', (select count(*) from cl where cl.teacher_id = t.id and cl.opened_at > now() - interval '7 days'),
      'lessons30', (select count(*) from cl where cl.teacher_id = t.id and cl.opened_at > now() - interval '30 days'),
      'lastHomework', (select max(hw.created_at) from hw where hw.teacher_id = t.id),
      'homeworks30', (select count(*) from hw where hw.teacher_id = t.id and hw.created_at > now() - interval '30 days'),
      'hwAssigned', (select count(*) from public.homework_students s join hw on hw.id = s.homework_id where hw.teacher_id = t.id),
      'hwSubmitted', (select count(*) from public.homework_students s join hw on hw.id = s.homework_id where hw.teacher_id = t.id and s.submitted_at is not null),
      'hwReviewed', (select count(*) from public.homework_students s join hw on hw.id = s.homework_id where hw.teacher_id = t.id and s.reviewed_at is not null),
      'ownCourses', (select count(*) from own where own.owner_id = t.id),
      'ownLessons', (select count(*) from public.lessons l join own on own.id = l.course_id where own.owner_id = t.id),
      'ownExercises', (select count(*) from public.exercises e join own on own.id = e.course_id where own.owner_id = t.id),
      'classAnswers', (select count(*) from public.class_answers a join cls c on c.id = a.class_id where c.teacher_id = t.id),
      'homeworkAnswers', (select count(*) from public.homework_answers a join hw on hw.id = a.homework_id where hw.teacher_id = t.id),
      'wordsAdded', (select count(*) from public.vocabulary v where v.added_by = t.id and v.student_id <> t.id),
      'wordReviews30', (select count(*) from public.vocabulary_reviews r join ts on ts.student_id = r.student_id where ts.teacher_id = t.id and r.reviewed_at > now() - interval '30 days'),
      'chatTeacher', (select count(*) from public.chat_messages m join cls c on c.id = m.class_id where c.teacher_id = t.id and m.author_id = t.id and m.deleted_at is null),
      'chatStudents', (select count(*) from public.chat_messages m join cls c on c.id = m.class_id where c.teacher_id = t.id and m.author_id <> t.id and m.deleted_at is null),
      'schedules', (select count(*) from public.schedule_events e join cls c on c.id = e.class_id where c.teacher_id = t.id),
      'studentsActive7', (select count(*) from ts where ts.teacher_id = t.id and ts.last_sign_in_at > now() - interval '7 days'),
      'studentsNever', (select count(*) from ts where ts.teacher_id = t.id and ts.last_sign_in_at is null),
      'ai30', (select count(*) from public.ai_usage a where a.teacher_id = t.id and a.created_at > now() - interval '30 days'),
      'aiByKind', coalesce((select jsonb_object_agg(k.kind, k.n) from (select a.kind, count(*) n from public.ai_usage a where a.teacher_id = t.id group by a.kind) k), '{}'::jsonb),
      'paidSum', (select coalesce(sum(p.amount), 0) from public.payment_requests p where p.teacher_id = t.id and p.status = 'confirmed'),
      'payments', (select count(*) from public.payment_requests p where p.teacher_id = t.id and p.status = 'confirmed')
    )
  from t;
$$;

revoke execute on function public.admin_teacher_activity() from public, anon, authenticated;
grant execute on function public.admin_teacher_activity() to service_role;
