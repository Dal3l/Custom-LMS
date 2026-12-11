-- Homework can also take exercises from the lesson itself (not only from its
-- Homework part): the teacher sends what was done in class to do again at home.
-- Any exercise of the homework's lesson may be added now.
drop policy "homework_exercises: teacher adds the lesson homework" on public.homework_exercises;
create policy "homework_exercises: teacher adds exercises of the lesson" on public.homework_exercises
  for insert to authenticated
  with check (
    private.teaches_homework(homework_id)
    and exists (
      select 1 from public.exercises e join public.homeworks h on h.id = homework_exercises.homework_id
      where e.id = homework_exercises.exercise_id and e.lesson_id = h.lesson_id
    )
  );
