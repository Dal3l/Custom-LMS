import { createClient } from "@supabase/supabase-js";
import { expect as baseExpect, test, type Page } from "@playwright/test";
import { createTempStudent, removeTempStudents } from "./temp-student";
import { lessonTool } from "./tools";

// The placement test's report: a student answered parts A1 and A2 right (one
// A1 topic wrong, one A2 task right only on the second try) and part B1 wrong.
// The teacher opens "Placement report" in the lesson's tools: level A2, start
// English B1 from its first lesson, the A1 and A2 gaps with their lessons.
const teacher = { email: process.env.E2E_TEACHER_EMAIL, password: process.env.E2E_TEACHER_PASSWORD };
const secret = process.env.SUPABASE_SECRET_KEY;
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const PLACEMENT_COURSE = "357f9bab-4ad4-4924-8cb1-b0b6638c608f";

const expect = baseExpect.configure({ timeout: 20_000 });
const admin = () => createClient(url!, secret!, { auth: { persistSession: false } });

async function login(page: Page, email: string, password: string) {
  await page.goto("/ru/login");
  await page.getByLabel("Электронная почта").fill(email);
  await page.getByLabel("Пароль", { exact: true }).fill(password);
  await page.getByRole("button", { name: "Войти", exact: true }).click();
  await expect(page).toHaveURL(/\/ru\/dashboard/);
}

type Key = { answers?: Record<string, number | boolean>; correct?: Record<string, string[]> };
type Content = { questions?: { id: string; options: { id: string }[] }[]; parts?: { t: string; id?: string; options?: string[] }[] };

/** The answer with every part right (or every part wrong). */
function answerFor(type: string, content: Content, key: Key, right: boolean) {
  if (type === "multiple_choice") {
    const selected: Record<string, string[]> = {};
    for (const q of content.questions ?? []) {
      const good = key.correct![q.id]!;
      selected[q.id] = right ? good : [q.options.find((o) => !good.includes(o.id))!.id];
    }
    return { selected };
  }
  if (type === "true_false") {
    return { values: Object.fromEntries(Object.entries(key.answers!).map(([id, v]) => [id, right ? v : !v])) };
  }
  // gap_select: the index of the right option, or the next one.
  return { values: Object.fromEntries(Object.entries(key.answers!).map(([id, v]) => [id, right ? v : ((v as number) + 1) % 3])) };
}

test.describe("placement test", () => {
  test.skip(!teacher.email || !teacher.password || !secret || !url, "test accounts not configured");
  test.setTimeout(180_000);
  const cleanup = { classes: [] as string[] };
  test.afterAll(async () => {
    await removeTempStudents();
    if (cleanup.classes.length) await admin().from("classes").delete().in("id", cleanup.classes);
  });

  test("the teacher sees the level, where to start and the gaps", async ({ page }, testInfo) => {
    const db = admin();
    const stamp = `${Date.now()}-${testInfo.project.name}`;
    const pupil = await createTempStudent(stamp, "Тест Уровня");
    const { data: users } = await db.auth.admin.listUsers({ perPage: 1000 });
    const teacherId = users.users.find((u) => u.email === teacher.email)!.id;
    const { data: mod } = await db.from("modules").select("id, lessons(id)").eq("course_id", PLACEMENT_COURSE).single();
    const lessonId = mod!.lessons[0]!.id;
    const { data: cls } = await db.from("classes").insert({ teacher_id: teacherId, name: `E2E уровень ${stamp}` }).select("id").single();
    cleanup.classes.push(cls!.id);
    await db.from("class_members").insert({ class_id: cls!.id, student_id: pupil.id });
    await db.from("class_lessons").insert({ class_id: cls!.id, lesson_id: lessonId });

    const { data: sections } = await db
      .from("sections")
      .select("title, exercises(id, type, title, content, exercise_keys(answer_key))")
      .eq("lesson_id", lessonId);
    const rows = [];
    for (const s of sections!) {
      const part = s.title.match(/Part (\d)/)?.[1];
      if (!part || Number(part) > 3) continue;
      for (const e of s.exercises) {
        const key = (e.exercise_keys as unknown as { answer_key: Key } | null)?.answer_key;
        if (!key || !["gap_select", "multiple_choice", "true_false"].includes(e.type)) continue;
        // A1 "Task 9" (some / any…) wrong — a gap; part 3 (B1) wrong.
        const right = part !== "3" && !e.title.startsWith("Task 9.");
        let answer: Record<string, unknown> = answerFor(e.type, e.content as Content, key, right);
        // A2 "Task 20" (Present Perfect): right now, but two of three after a wrong try — they count as wrong.
        if (e.title.startsWith("Task 20.")) answer = { ...answer, tries: { g1: [1], g2: [1] }, revealed: [] };
        rows.push({ class_id: cls!.id, exercise_id: e.id, student_id: pupil.id, lesson_id: lessonId, answer });
      }
    }
    const { error } = await db.from("class_answers").insert(rows);
    expect(error).toBeNull();

    await login(page, teacher.email!, teacher.password!);
    await page.goto(`/ru/classes/${cls!.id}/lessons/${lessonId}`);
    await expect(page.getByText("How the test works")).toBeVisible();
    await (await lessonTool(page, "Отчёт по тесту")).click();
    const report = page.getByTestId("placement-report");
    await expect(report.getByRole("heading", { name: "Уровень: A2" })).toBeVisible();
    // Part 3 (B1) has less than half right: the test is over.
    await expect(report.getByText("Тест завершён — уровень окончательный.")).toBeVisible();
    await expect(report.getByText("Курс English B1")).toBeVisible();
    await expect(report.getByRole("link", { name: /English B1 · .* · 1\. What have you been up to\?/ })).toBeVisible();
    // The gaps: the A1 topic answered wrong and the A2 task right only on the second try.
    await expect(report.getByText("countable / uncountable, some / any, how much / how many")).toBeVisible();
    await expect(report.getByRole("link", { name: /English A1 · .* · 1\. What's in your fridge\?/ })).toBeVisible();
    await expect(report.getByText("Present Perfect: ever / never, vs Past Simple")).toBeVisible();
    // Part results: B1 started, all wrong.
    await expect(report.getByText(/^0 из \d+ · 0%$/)).toBeVisible();
  });
  test("at home the parts open one by one and the test stops below half", async ({ browser }, testInfo) => {
    const db = admin();
    const stamp = `${Date.now()}-${testInfo.project.name}-home`;
    const pupil = await createTempStudent(stamp, "Тест Дома");
    const { data: users } = await db.auth.admin.listUsers({ perPage: 1000 });
    const teacherId = users.users.find((u) => u.email === teacher.email)!.id;
    const { data: mod } = await db.from("modules").select("id, lessons(id)").eq("course_id", PLACEMENT_COURSE).single();
    const lessonId = mod!.lessons[0]!.id;
    const { data: cls } = await db.from("classes").insert({ teacher_id: teacherId, name: `E2E уровень дома ${stamp}` }).select("id").single();
    cleanup.classes.push(cls!.id);
    await db.from("class_members").insert({ class_id: cls!.id, student_id: pupil.id });
    await db.from("class_lessons").insert({ class_id: cls!.id, lesson_id: lessonId });
    const { data: sections } = await db
      .from("sections")
      .select("title, exercises(id, type, title, content, position, exercise_keys(answer_key))")
      .eq("lesson_id", lessonId);
    // The whole test as homework.
    const all = sections!.flatMap((s) => s.exercises);
    const { data: hw } = await db.from("homeworks").insert({ class_id: cls!.id, lesson_id: lessonId }).select("id").single();
    await db.from("homework_exercises").insert(all.map((e, position) => ({ homework_id: hw!.id, exercise_id: e.id, position })));
    await db.from("homework_students").insert({ homework_id: hw!.id, student_id: pupil.id });
    const answerPart = async (n: number, right: boolean, skip?: string) => {
      const s = sections!.find((x) => x.title.startsWith(`Part ${n}`))!;
      const rows = s.exercises.flatMap((e) => {
        const key = (e.exercise_keys as unknown as { answer_key: Key } | null)?.answer_key;
        if (!key || e.id === skip || !["gap_select", "multiple_choice", "true_false"].includes(e.type)) return [];
        return [{ homework_id: hw!.id, exercise_id: e.id, student_id: pupil.id, answer: answerFor(e.type, e.content as Content, key, right) }];
      });
      expect((await db.from("homework_answers").insert(rows)).error).toBeNull();
    };
    // One task of part 1 is answered on the page itself.
    const part1 = sections!.find((x) => x.title.startsWith("Part 1"))!;
    const byHand = [...part1.exercises].sort((a, b) => a.position - b.position).find((e) => e.type === "gap_select")!;
    const byHandKey = (byHand.exercise_keys as unknown as { answer_key: Key }).answer_key;

    const sp = await (await browser.newContext(testInfo.project.use)).newPage();
    await login(sp, pupil.email, pupil.password);
    await sp.goto(`/ru/classes/${cls!.id}/lessons/${lessonId}?tab=homework`);
    const gate = sp.getByTestId("placement-gate");
    await expect(gate).toContainText("Part 1 · A1");
    await expect(gate).toContainText("Проверить часть");
    // Part 2 is not even sent to the student yet.
    await expect(sp.getByText("Task 16. Choose the correct option.")).toHaveCount(0);

    // Part 1: all right but one task, answered here. No "Check" on the tasks — one "Check part" under the part.
    await answerPart(1, true, byHand.id);
    await sp.reload();
    await sp.getByRole("button", { name: /Part 1 · A1/ }).filter({ visible: true }).first().click();
    const footer = sp.getByTestId("test-part");
    await expect(footer).toContainText(/Отвечено \d+ из \d+/);
    const checkPart = footer.getByRole("button", { name: "Проверить часть" });
    await expect(checkPart).toBeDisabled();
    const task = sp.locator(`#exercise-${byHand.id}`);
    await expect(task.getByRole("button", { name: "Проверить" })).toHaveCount(0);
    for (const [gap, v] of Object.entries(byHandKey.answers!)) {
      await task.locator("select").nth(Object.keys(byHandKey.answers!).indexOf(gap)).selectOption(String(v));
    }
    await expect(checkPart).toBeEnabled();
    await checkPart.click();
    await sp.getByRole("alertdialog").getByRole("button", { name: "Проверить часть" }).click();
    // Half right or more: part 2 opens by itself.
    await expect(sp.locator("[data-lesson-sheet]").getByRole("heading", { name: "Part 2 · A2", exact: true })).toBeVisible();
    await expect(gate).toContainText("Part 2 · A2");
    if (testInfo.project.name === "desktop") await sp.screenshot({ path: testInfo.outputPath("part2.png") });
    // Part 1 is checked: its answers can't be changed any more.
    await sp.getByRole("button", { name: /Part 1 · A1/ }).filter({ visible: true }).first().click();
    await expect(footer).toContainText("Часть проверена");
    await expect(task.locator("select").first()).toBeDisabled();
    if (testInfo.project.name === "desktop") await sp.screenshot({ path: testInfo.outputPath("part1-checked.png"), fullPage: true });

    // Part 2 all wrong → the test ends with level A1; part 3 never opens.
    await answerPart(2, false);
    await sp.reload();
    await sp.getByRole("button", { name: /Part 2 · A2/ }).filter({ visible: true }).first().click();
    await footer.getByRole("button", { name: "Проверить часть" }).click();
    await sp.getByRole("alertdialog").getByRole("button", { name: "Проверить часть" }).click();
    await expect(gate).toContainText("Тест завершён");
    await expect(gate).toContainText("Ваш примерный уровень: A1");
    await expect(footer).toContainText("Тест завершён!");
    await expect(sp.getByRole("button", { name: /Part 3 · B1/ })).toHaveCount(0);
  });
});
