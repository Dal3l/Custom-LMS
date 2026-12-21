import { createClient } from "@supabase/supabase-js";
import { expect as baseExpect, test, type BrowserContextOptions, type Page } from "@playwright/test";
import { createTempStudent, removeTempStudents } from "./temp-student";

// Three tries in any exercise: the student's wrong answers are kept, after the
// third one the right answer is put in (not counted), and the teacher sees the tries.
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

test.describe("tries", () => {
  test.skip(!teacher.email || !teacher.password || !secret || !url, "test accounts not configured");
  test.setTimeout(180_000);
  const cleanup = { courses: [] as string[], classes: [] as string[] };
  test.afterAll(async () => {
    await removeTempStudents();
    if (!secret || !url) return;
    if (cleanup.classes.length) await admin().from("classes").delete().in("id", cleanup.classes);
    if (cleanup.courses.length) await admin().from("courses").delete().in("id", cleanup.courses);
  });

  test("three wrong tries, then the answer; the teacher sees them", async ({ page, browser }, testInfo) => {
    const options = testInfo.project.use as BrowserContextOptions;
    const stamp = `${Date.now()}-${testInfo.project.name}`;
    const db = admin();
    const pupil = await createTempStudent(stamp);
    const { data: users } = await db.auth.admin.listUsers({ perPage: 200 });
    const teacherId = users.users.find((u) => u.email === teacher.email)!.id;
    const { data: course } = await db.from("courses").insert({ owner_id: teacherId, title: `E2E попытки ${stamp}`, language: "en" }).select("id").single();
    cleanup.courses.push(course!.id);
    const { data: mod } = await db.from("modules").insert({ course_id: course!.id, title: "Unit", position: 0 }).select("id").single();
    const { data: lesson } = await db.from("lessons").insert({ module_id: mod!.id, title: "Tries", position: 0 }).select("id").single();
    const { data: section } = await db.from("sections").insert({ lesson_id: lesson!.id, title: "Practice", position: 0 }).select("id").single();
    const { data: ex } = await db
      .from("exercises")
      .insert({
        section_id: section!.id,
        type: "multiple_choice",
        title: "Choose",
        position: 0,
        content: {
          questions: [
            {
              id: "qqqqqqq1",
              text: "Capital of France?",
              multiple: false,
              options: ["London", "Rome", "Madrid", "Paris"].map((text, i) => ({ id: `oooooo0${i + 1}`, text })),
            },
          ],
        },
      })
      .select("id, course_id")
      .single();
    await db.from("exercise_keys").insert({ exercise_id: ex!.id, course_id: ex!.course_id, answer_key: { correct: { qqqqqqq1: ["oooooo04"] } } });
    const { data: cls } = await db.from("classes").insert({ teacher_id: teacherId, name: `E2E попытки ${stamp}` }).select("id").single();
    cleanup.classes.push(cls!.id);
    await db.from("class_members").insert({ class_id: cls!.id, student_id: pupil.id });
    await db.from("class_lessons").insert({ class_id: cls!.id, lesson_id: lesson!.id });
    const lessonUrl = `/ru/classes/${cls!.id}/lessons/${lesson!.id}`;

    const sp = await (await browser.newContext(options)).newPage();
    await login(sp, pupil.email, pupil.password);
    await sp.goto(lessonUrl);
    for (const wrong of ["London", "Rome", "Madrid"]) {
      await sp.getByRole("radio", { name: wrong }).click();
      await sp.getByRole("button", { name: "Проверить" }).click();
      await expect(sp.getByText("0 из 1", { exact: true }).filter({ visible: true }).first()).toBeVisible();
    }
    // Out of tries: Paris is chosen by itself, but it doesn't count.
    await expect(sp.getByRole("radio", { name: "Paris" })).toBeChecked();
    await expect(sp.getByText(/Правильный ответ показан после 3 попыток/)).toBeVisible();

    // The teacher sees a mark to the left of the question; a click shows the three tries.
    await login(page, teacher.email!, teacher.password!);
    await page.goto(lessonUrl);
    await page.waitForLoadState("networkidle");
    await page.getByRole("button", { name: "Ученик ошибся 3 раза — посмотреть" }).click();
    const tries = page.getByRole("dialog");
    await expect(tries).toContainText("Ответы ученика до этого");
    for (const w of ["London", "Rome", "Madrid"]) await expect(tries).toContainText(w);
    await expect(tries).toContainText("ответ показан после 3 попыток");
    if (testInfo.project.name === "desktop") await page.screenshot({ path: testInfo.outputPath("teacher-tries.png") });
    await page.keyboard.press("Escape");

    // The teacher does the task on their own screen: the student's answer stays.
    await page.getByRole("radio", { name: "Rome" }).click();
    const note = page.getByText("Вы выполняете задание у себя — у ученика ничего не меняется.");
    await expect(note).toBeVisible();
    await expect(page.getByRole("radio", { name: "Rome" })).toBeChecked();
    await page.getByRole("button", { name: "Проверить" }).click();
    await expect(page.getByRole("radio", { name: "Rome" })).toBeChecked();
    if (testInfo.project.name === "desktop") await page.screenshot({ path: testInfo.outputPath("teacher-try.png") });
    await page.getByRole("button", { name: "Ответ ученика" }).click();
    await expect(note).toHaveCount(0);
    await expect(page.getByRole("radio", { name: "Paris" })).toBeChecked();
    await sp.reload();
    await expect(sp.getByRole("radio", { name: "Paris" })).toBeChecked();
    await sp.context().close();
  });
});
