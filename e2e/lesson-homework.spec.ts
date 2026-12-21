import { createClient } from "@supabase/supabase-js";
import { expect as baseExpect, test, type BrowserContextOptions, type Page } from "@playwright/test";
import { createTempStudent, removeTempStudents } from "./temp-student";

// Homework from the lesson itself (the lesson has no Homework part): the
// teacher sees the first-steps tip pointing at the homework tool, puts an
// exercise to homework from its "…" menu or picks "all lesson exercises", sends
// it; the student does it on the Homework tab.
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

test.describe("homework from the lesson", () => {
  test.skip(!teacher.email || !teacher.password || !secret || !url, "test accounts not configured");
  test.setTimeout(180_000);
  const cleanup = { courses: [] as string[], classes: [] as string[] };
  test.afterAll(async () => {
    await removeTempStudents();
    if (!secret || !url) return;
    if (cleanup.classes.length) await admin().from("classes").delete().in("id", cleanup.classes);
    if (cleanup.courses.length) await admin().from("courses").delete().in("id", cleanup.courses);
  });

  test("send lesson exercises as homework", async ({ page, browser }, testInfo) => {
    const options = testInfo.project.use as BrowserContextOptions;
    const stamp = `${Date.now()}-${testInfo.project.name}`;
    const db = admin();
    const pupil = await createTempStudent(stamp);
    const { data: users } = await db.auth.admin.listUsers({ perPage: 200 });
    const teacherId = users.users.find((u) => u.email === teacher.email)!.id;
    const { data: course } = await db.from("courses").insert({ owner_id: teacherId, title: `E2E урок-домашка ${stamp}`, language: "en" }).select("id").single();
    cleanup.courses.push(course!.id);
    const { data: mod } = await db.from("modules").insert({ course_id: course!.id, title: "Unit", position: 0 }).select("id").single();
    const { data: lesson } = await db.from("lessons").insert({ module_id: mod!.id, title: "Birds", position: 0 }).select("id").single();
    const { data: section } = await db.from("sections").insert({ lesson_id: lesson!.id, title: "In class", position: 0, kind: "lesson" }).select("id").single();
    const { data: tf } = await db
      .from("exercises")
      .insert({ section_id: section!.id, type: "true_false", title: "Owls", content: { statements: [{ id: "st000001", text: "Owls sleep at night" }] }, position: 0 })
      .select("id, course_id")
      .single();
    await db.from("exercise_keys").insert({ exercise_id: tf!.id, course_id: tf!.course_id, answer_key: { answers: { st000001: false } } });
    await db.from("exercises").insert({ section_id: section!.id, type: "open_answer", title: "Write about an owl", content: { minWords: 3 }, position: 1 });
    const { data: cls } = await db.from("classes").insert({ teacher_id: teacherId, name: `E2E урок-домашка ${stamp}` }).select("id").single();
    cleanup.classes.push(cls!.id);
    await db.from("class_members").insert({ class_id: cls!.id, student_id: pupil.id });
    await db.from("class_lessons").insert({ class_id: cls!.id, lesson_id: lesson!.id });
    const lessonUrl = `/ru/classes/${cls!.id}/lessons/${lesson!.id}`;

    // Tips are off in automated browsers; this test turns them on.
    await page.addInitScript(() => window.localStorage.setItem("linguaroom.tour.test", "1"));
    await login(page, teacher.email!, teacher.password!);
    await page.goto(lessonUrl);
    await expect(page.getByText("Owls sleep at night")).toBeVisible();

    // The first-steps tip shows where homework is given (the Homework tab); "Got it" hides it for good.
    const tip = page.getByRole("status").filter({ hasText: "Домашка — здесь" });
    await expect(tip).toBeVisible();
    await tip.getByRole("button", { name: "Понятно" }).click();
    await expect(tip).toHaveCount(0);
    await page.reload();
    await expect(page.getByText("Owls sleep at night")).toBeVisible();
    await expect(tip).toHaveCount(0);

    // The Homework tab is there before any homework: empty, with "Add exercises".
    await page.getByRole("navigation", { name: "Урок и домашка" }).getByRole("link", { name: /Домашка/ }).click();
    await expect(page.getByText("Домашки к этому уроку пока нет")).toBeVisible();
    await expect(page.getByText("Домашки с других уроков")).toBeVisible();
    await page.getByRole("link", { name: "Добавить задания" }).click();
    await expect(page.getByRole("dialog", { name: "Отправить домашку" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog", { name: "Отправить домашку" })).toHaveCount(0);

    // One exercise to homework from its "…" menu: it gets a "To homework" mark.
    const card = page.locator("li[id^=exercise-]", { hasText: "Owls sleep at night" });
    await card.getByRole("button", { name: "Действия с заданием" }).click();
    await page.getByRole("menuitem", { name: "В домашку" }).click();
    await expect(card.getByText("В домашку")).toBeVisible();
    await expect(page.getByRole("menu")).toHaveCount(0);

    // No homework tool among the tools any more: a picked exercise brings up "Send homework".
    await expect(page.getByRole("button", { name: "Отправить домашку", exact: true })).toHaveCount(0);
    await page.getByRole("button", { name: "Отправить домашку · 1" }).click();
    const sheet = page.getByRole("dialog", { name: "Отправить домашку" });
    await expect(sheet.getByText("Выбрано 1 задание")).toBeVisible();
    await sheet.getByRole("button", { name: "Все задания урока (2)" }).click();
    await expect(sheet.getByText("Выбрано 2 задания")).toBeVisible();
    await sheet.getByRole("button", { name: "Отправить 2 задания" }).click();
    await expect(page.getByText("Домашка отправлена")).toBeVisible();
    await expect(page.getByText("Отправлено", { exact: true }).filter({ visible: true })).toHaveCount(2);

    // The student does it on the lesson's Homework tab.
    const sp = await (await browser.newContext(options)).newPage();
    await login(sp, pupil.email, pupil.password);
    await sp.goto(`${lessonUrl}?tab=homework`);
    await expect(sp.getByText("Owls sleep at night")).toBeVisible();
    await expect(sp.getByText("Write about an owl")).toBeVisible();
    await sp.getByRole("radio", { name: "False", exact: true }).click();
    await sp.getByRole("button", { name: "Проверить" }).click();
    await expect(sp.getByLabel("Ответ правильный")).toBeVisible();
    await expect
      .poll(async () => {
        const { data } = await db.from("homework_answers").select("result").eq("student_id", pupil.id).eq("exercise_id", tf!.id);
        return data?.length ?? 0;
      })
      .toBe(1);
  });
});
