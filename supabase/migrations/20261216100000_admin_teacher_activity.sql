-- Detailed activity of every teacher, for the admin page only.
-- One row per teacher with a subscription; numbers are counted in the database,
-- so they stay right however many rows there are (PostgREST returns at most 1000 rows).
-- Only the service role can call it (the admin page checks is_admin first).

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
        (select max(greatest(cl.opened_at, cl.finished_at)) from cl where cl.teacher_id = t.id),
        (select max(hw.created_at) from hw where hw.teacher_id = t.id),
        (select max(own.updated_at) from own where own.owner_id = t.id),
        (select max(m.created_at) from public.chat_messages m where m.author_id = t.id),
        (select max(a.created_at) from public.ai_usage a where a.teacher_id = t.id)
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
