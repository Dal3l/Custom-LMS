import { createClient } from "@supabase/supabase-js";
import { expect as baseExpect, test, type BrowserContextOptions, type Page } from "@playwright/test";
import { createTempStudent, removeTempStudents } from "./temp-student";
import { lessonTool } from "./tools";

// In a class lesson the teacher hides an exercise from the students and shows
// it again, draws over an exercise (the student sees the drawing), and in a
// student's homework sees the right answers under a wrong answer.
const teacher = { email: process.env.E2E_TEACHER_EMAIL, password: process.env.E2E_TEACHER_PASSWORD };
const secret = process.env.SUPABASE_SECRET_KEY;
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;

const expect = baseExpect.configure({ timeout: 20_000 });
const admin = () => createClient(url!, secret!, { auth: { persistSession: false } });

async function login(page: Page, email: string, password: string) {
  await page.goto("/ru/login");
  await page.getByLabel("Электронная почта").fill(email);
  await page.getByLabel("Пароль", { exact: true }).fill(password);
  await page.getByRole("button", { name: "Войти", exact: true }).click();
  await expect(page).toHaveURL(/\/ru\/dashboard/);
}

test.describe("drawing, hiding, right answers in homework", () => {
  test.skip(!teacher.email || !teacher.password || !secret || !url, "test accounts not configured");
  test.setTimeout(180_000);
  const cleanup = { courses: [] as string[], classes: [] as string[] };
  test.afterAll(async () => {
    await removeTempStudents();
    if (!secret || !url) return;
    if (cleanup.classes.length) await admin().from("classes").delete().in("id", cleanup.classes);
    if (cleanup.courses.length) await admin().from("courses").delete().in("id", cleanup.courses);
  });

  test("hide, draw, right answers", async ({ page, browser }, testInfo) => {
    const options = testInfo.project.use as BrowserContextOptions;
    const stamp = `${Date.now()}-${testInfo.project.name}`;
    const db = admin();
    const pupil = await createTempStudent(stamp);
    const { data: users } = await db.auth.admin.listUsers({ perPage: 200 });
    const teacherId = users.users.find((u) => u.email === teacher.email)!.id;
    const { data: course } = await db.from("courses").insert({ owner_id: teacherId, title: `E2E рисование ${stamp}`, language: "en" }).select("id").single();
    cleanup.courses.push(course!.id);
    const { data: mod } = await db.from("modules").insert({ course_id: course!.id, title: "Unit", position: 0 }).select("id").single();
    const { data: lesson } = await db.from("lessons").insert({ module_id: mod!.id, title: "Cats", position: 0 }).select("id").single();
    const { data: section } = await db.from("sections").insert({ lesson_id: lesson!.id, title: "In class", position: 0, kind: "lesson" }).select("id").single();
    const { data: tf } = await db
      .from("exercises")
      .insert({ section_id: section!.id, type: "true_false", title: "Cats", content: { statements: [{ id: "st000001", text: "Cats can bark" }] }, position: 0 })
      .select("id, course_id")
      .single();
    await db.from("exercise_keys").insert({ exercise_id: tf!.id, course_id: tf!.course_id, answer_key: { answers: { st000001: false } } });
    await db.from("exercises").insert({ section_id: section!.id, type: "open_answer", title: "Write about a cat", content: { minWords: 3 }, position: 1 });
    const { data: cls } = await db.from("classes").insert({ teacher_id: teacherId, name: `E2E рисование ${stamp}` }).select("id").single();
    cleanup.classes.push(cls!.id);
    await db.from("class_members").insert({ class_id: cls!.id, student_id: pupil.id });
    await db.from("class_lessons").insert({ class_id: cls!.id, lesson_id: lesson!.id });
    const lessonUrl = `/ru/classes/${cls!.id}/lessons/${lesson!.id}`;

    await login(page, teacher.email!, teacher.password!);
    await page.goto(lessonUrl);
    const card = page.locator("li[id^=exercise-]", { hasText: "Cats can bark" });
    await expect(card).toBeVisible();

    const sp = await (await browser.newContext(options)).newPage();
    await login(sp, pupil.email, pupil.password);
    await sp.goto(lessonUrl);
    await expect(sp.getByText("Cats can bark")).toBeVisible();

    // Hide from the students: gone for the student; shown again: back.
    await card.getByRole("button", { name: "Действия с заданием" }).click();
    await page.getByRole("menuitem", { name: "Скрыть от учеников" }).click();
    await expect(card.getByText("Скрыто от учеников")).toBeVisible();
    await expect(sp.getByText("Cats can bark")).toHaveCount(0);
    await expect(sp.getByText("Write about a cat")).toBeVisible();
    await expect(page.getByRole("menu")).toHaveCount(0);
    await card.getByRole("button", { name: "Действия с заданием" }).click();
    await page.getByRole("menuitem", { name: "Снова открыть ученикам" }).click();
    await expect(card.getByText("Скрыто от учеников")).toHaveCount(0);
    await expect(sp.getByText("Cats can bark")).toBeVisible();
    await expect(page.getByRole("menu")).toHaveCount(0);

    // Draw a line over the exercise; the student sees it.
    await (await lessonTool(page, "Рисовать на заданиях")).click();
    const toolbar = page.getByRole("toolbar", { name: "Рисование" });
    await expect(toolbar).toBeVisible();
    await toolbar.getByRole("button", { name: "Толстая линия" }).click();
    const layer = page.locator(`[data-ink-layer="${tf!.id}"]`);
    const box = (await layer.boundingBox())!;
    await page.mouse.move(box.x + 30, box.y + box.height / 2);
    await page.mouse.down();
    await page.mouse.move(box.x + 120, box.y + box.height / 2 + 5, { steps: 8 });
    await page.mouse.up();
    await expect(layer.locator("path")).toHaveCount(1);
    await expect(sp.locator(`[data-ink-layer="${tf!.id}"] path`)).toHaveCount(1);
    // The eraser removes it, for the student too.
    await toolbar.getByRole("button", { name: /Ластик/ }).click();
    await page.mouse.move(box.x + 70, box.y + box.height / 2 + 2);
    await page.mouse.down();
    await page.mouse.up();
    await expect(layer.locator("path")).toHaveCount(0);
    await expect(sp.locator(`[data-ink-layer="${tf!.id}"] path`)).toHaveCount(0);
    await toolbar.getByRole("button", { name: "Готово" }).click();
    await expect(toolbar).toHaveCount(0);

    // Homework answered wrongly: the teacher sees the right answers under it.
    const { data: hw } = await db.from("homeworks").insert({ class_id: cls!.id, lesson_id: lesson!.id }).select("id").single();
    await db.from("homework_exercises").insert({ homework_id: hw!.id, exercise_id: tf!.id, position: 0 });
    await db.from("homework_students").insert({ homework_id: hw!.id, student_id: pupil.id });
    await db.from("homework_answers").insert({
      homework_id: hw!.id,
      exercise_id: tf!.id,
      student_id: pupil.id,
      answer: { answers: { st000001: true } },
      result: { parts: { st000001: false }, score: 0, correct: false },
    });
    await page.goto(`/ru/homework/${hw!.id}/${pupil.id}`);
    const right = page.getByRole("region", { name: "Правильные ответы" });
    await expect(right).toBeVisible();
    await expect(right.getByRole("radio", { name: "False", exact: true })).toHaveAttribute("aria-checked", "true");
  });
});
