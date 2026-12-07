import { createClient } from "@supabase/supabase-js";
import { createTempStudent, removeTempStudents } from "./temp-student";
import { expect as baseExpect, test, type BrowserContextOptions, type Page } from "@playwright/test";

// The dictionary: the teacher adds words for the student during a lesson (with
// the Dictionary tool, and by selecting a word: translation shown, own variant);
// the student finds them in their Dictionary, selects words anywhere in the
// lesson (translation + "+"), edits and deletes words.
// Nobody adds words to someone else's dictionary.
const teacher = { email: process.env.E2E_TEACHER_EMAIL, password: process.env.E2E_TEACHER_PASSWORD };
const secret = process.env.SUPABASE_SECRET_KEY;
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

const expect = baseExpect.configure({ timeout: 20_000 });
const admin = () => createClient(url!, secret!, { auth: { persistSession: false } });

async function login(page: Page, email: string, password: string) {
  await page.goto("/ru/login");
  await page.getByLabel("Электронная почта").fill(email);
  await page.getByLabel("Пароль", { exact: true }).fill(password);
  await page.getByRole("button", { name: "Войти", exact: true }).click();
  await expect(page).toHaveURL(/\/ru\/dashboard/);
}

/** Selects a word anywhere on the (visible) page, like a mouse would. */
async function select(page: Page, word: string, within = "main") {
  await page.evaluate(
    ([w, area]) => {
      const root = document.querySelector(area) ?? document.body;
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let node: Node | null;
      while ((node = walker.nextNode())) {
        const parent = node.parentElement;
        if (!parent || parent.offsetParent === null || parent.closest("[data-word-popup]")) continue;
        const i = node.textContent!.indexOf(w);
        if (i >= 0) {
          const range = document.createRange();
          range.setStart(node, i);
          range.setEnd(node, i + w.length);
          window.getSelection()!.removeAllRanges();
          window.getSelection()!.addRange(range);
          return;
        }
      }
      throw new Error(`"${w}" not found`);
    },
    [word, within],
  );
}

test.describe("dictionary", () => {
  test.skip(!teacher.email || !teacher.password || !secret || !url || !anonKey, "test accounts not configured");
  test.setTimeout(180_000);
  const cleanup = { courses: [] as string[], classes: [] as string[] };
  test.afterAll(async () => {
    await removeTempStudents();
    if (!secret || !url) return;
    if (cleanup.classes.length) await admin().from("classes").delete().in("id", cleanup.classes);
    if (cleanup.courses.length) await admin().from("courses").delete().in("id", cleanup.courses);
  });

  test("teacher and student add words", async ({ page, browser }, testInfo) => {
    const options = testInfo.project.use as BrowserContextOptions;
    const stamp = `${Date.now()}-${testInfo.project.name}`;
    const db = admin();
    const pupil = await createTempStudent(stamp, `Ученик ${stamp}`);
    const other = await createTempStudent(`${stamp}-other`, "Чужой Ученик");
    const { data: users } = await db.auth.admin.listUsers({ perPage: 200 });
    const teacherId = users.users.find((u) => u.email === teacher.email)!.id;
    const { data: course } = await db.from("courses").insert({ owner_id: teacherId, title: `E2E словарь ${stamp}`, language: "en" }).select("id").single();
    cleanup.courses.push(course!.id);
    const { data: mod } = await db.from("modules").insert({ course_id: course!.id, title: "Unit", position: 0 }).select("id").single();
    const { data: lesson } = await db.from("lessons").insert({ module_id: mod!.id, title: "Fruit", position: 0 }).select("id").single();
    const { data: section } = await db.from("sections").insert({ lesson_id: lesson!.id, title: "Reading", position: 0 }).select("id").single();
    await db.from("exercises").insert({
      section_id: section!.id,
      type: "text",
      title: "Fruit story",
      content: { doc: { type: "doc", content: [{ type: "paragraph", content: [{ type: "text", text: "I eat an orange every morning." }] }] } },
      position: 0,
    });
    const { data: cls } = await db.from("classes").insert({ teacher_id: teacherId, name: `E2E словарь ${stamp}` }).select("id").single();
    cleanup.classes.push(cls!.id);
    await db.from("class_members").insert({ class_id: cls!.id, student_id: pupil.id });
    await db.from("class_lessons").insert({ class_id: cls!.id, lesson_id: lesson!.id });
    const lessonUrl = `/ru/classes/${cls!.id}/lessons/${lesson!.id}`;

    // The translation and dictionary services answer (stand-ins: not reachable from tests).
    const TRANSLATIONS: Record<string, string[]> = { apple: ["яблоко", "яблоня"], orange: ["апельсин", "оранжевый"], morning: ["утро"], story: ["рассказ", "история"] };
    const fakeLookup = async (p: Page) => {
      await p.route("**/api/dictionary?**", (route) =>
        route.fulfill({ json: { ok: true, transcription: "/ˈɒr.ɪndʒ/", audioUrl: null, example: "" } }),
      );
      await p.route("**/api/translate?**", (route) => {
        const term = new URL(route.request().url()).searchParams.get("term") ?? "";
        return route.fulfill({ json: { ok: true, variants: TRANSLATIONS[term.toLowerCase()] ?? [] } });
      });
    };

    // The teacher, during the lesson: Dictionary → a word for the student.
    await login(page, teacher.email!, teacher.password!);
    await fakeLookup(page);
    await page.goto(lessonUrl);
    // The lesson Dictionary: type a word → its translations right away → "+" on one.
    await page.getByRole("button", { name: "Словарь" }).filter({ visible: true }).first().click();
    const panel = page.getByRole("dialog", { name: "Словарь" });
    await panel.getByRole("textbox", { name: "Добавить слово" }).fill("apple");
    await panel.getByRole("button", { name: "Перевести" }).click();
    await expect(panel.getByRole("group", { name: "Переводы слова «apple»" })).toContainText("яблоня");
    await panel.getByRole("button", { name: "Добавить с переводом «яблоко»" }).click();
    await expect(page.getByText("«apple» — в словаре у 1 ученика")).toBeVisible();
    const lessonWords = panel.getByRole("list", { name: "Слова ученика" });
    await expect(lessonWords.getByRole("listitem").filter({ hasText: "apple" })).toContainText("яблоко");
    // No translation found: the teacher's own variant.
    await panel.getByRole("textbox", { name: "Добавить слово" }).fill("pear");
    await panel.getByRole("button", { name: "Перевести" }).click();
    await expect(panel.getByText("Перевод не нашёлся — впишите свой.")).toBeVisible();
    await panel.getByRole("textbox", { name: "Свой вариант" }).fill("груша");
    await panel.getByRole("button", { name: "Добавить свой вариант" }).click();
    await expect(lessonWords.getByRole("listitem").filter({ hasText: "pear" })).toContainText("груша");
    // Removed again from the lesson.
    await lessonWords.getByRole("button", { name: "Убрать «pear»" }).click();
    await expect(lessonWords.getByRole("listitem").filter({ hasText: "pear" })).toHaveCount(0);
    if (testInfo.project.name === "desktop") await page.screenshot({ path: testInfo.outputPath("lesson-dictionary.png") });
    await page.keyboard.press("Escape");
    await expect(panel).toHaveCount(0);

    // Irregular verbs at the side of the lesson: search by any form.
    await page.getByRole("button", { name: "Неправильные глаголы" }).filter({ visible: true }).first().click();
    const verbs = page.getByRole("complementary", { name: "Неправильные глаголы" });
    await verbs.getByRole("searchbox", { name: "Найти глагол или перевод" }).fill("went");
    await expect(verbs.getByRole("listitem")).toHaveCount(1);
    await expect(verbs.getByRole("listitem")).toContainText("идти, ехать");
    if (testInfo.project.name === "desktop") await page.screenshot({ path: testInfo.outputPath("irregular-verbs.png") });
    await verbs.getByRole("button", { name: "Закрыть" }).click();
    await expect(verbs).toHaveCount(0);

    // The teacher selects a word in the text: a translation right away; they type
    // their own variant and press "For the student".
    await expect(page.getByText("I eat an orange every morning.").filter({ visible: true })).toBeVisible();
    await select(page, "morning");
    const teacherPopup = page.getByRole("dialog", { name: "Перевод: morning" });
    await expect(teacherPopup.getByRole("textbox", { name: "Перевод" })).toHaveValue("утро");
    await teacherPopup.getByRole("textbox", { name: "Перевод" }).fill("утро (раннее)");
    await teacherPopup.getByRole("button", { name: "Ученику" }).click();
    await expect(page.getByText("«morning» добавлено в словарь 1 ученика")).toBeVisible();
    await expect(teacherPopup).toHaveCount(0);

    // The student sees it in their Dictionary, marked "from the teacher", with the lesson.
    const sp = await (await browser.newContext(options)).newPage();
    await login(sp, pupil.email, pupil.password);
    await fakeLookup(sp);
    await sp.goto("/ru/vocabulary");
    const words = sp.getByRole("list", { name: "Словарь" });
    const apple = words.getByRole("listitem").filter({ hasText: "apple" });
    await expect(apple).toContainText("яблоко");
    await expect(apple).toContainText("от учителя");
    await expect(apple).toContainText("Fruit");
    await expect(apple.getByRole("button", { name: "Послушать «apple»" })).toBeVisible();

    // The teacher's word with the teacher's translation.
    await expect(words.getByRole("listitem").filter({ hasText: "morning" })).toContainText("утро (раннее)");

    // In the lesson: select a word → its translation and variants right away → "+".
    await sp.goto(lessonUrl);
    await expect(sp.getByText("I eat an orange every morning.").filter({ visible: true })).toBeVisible();
    await select(sp, "orange");
    const popup = sp.getByRole("dialog", { name: "Перевод: orange" });
    await expect(popup).toContainText("апельсин");
    await expect(popup).toContainText("/ˈɒr.ɪndʒ/");
    await popup.getByRole("button", { name: "оранжевый" }).click();
    await popup.getByRole("button", { name: "апельсин" }).click();
    await popup.getByRole("button", { name: "В словарь" }).click();
    await expect(sp.getByText("«orange» добавлено в словарь")).toBeVisible();

    // Any word on the page, e.g. in an exercise title.
    await select(sp, "story");
    const titlePopup = sp.getByRole("dialog", { name: "Перевод: story" });
    await expect(titlePopup).toContainText("рассказ");
    await titlePopup.getByRole("button", { name: "В словарь" }).click();
    await expect(sp.getByText("«story» добавлено в словарь")).toBeVisible();

    // The lesson's Dictionary on the student's side: the lesson's words and "Learn words".
    await sp.getByRole("button", { name: "Словарь" }).filter({ visible: true }).first().click();
    const myPanel = sp.getByRole("dialog", { name: "Словарь" });
    // The whole dictionary: words of this lesson and others; being learned / learned.
    await expect(myPanel.getByRole("tab", { name: "Учит · 4" })).toBeVisible();
    await expect(myPanel.getByRole("list", { name: "Слова ученика" }).getByRole("listitem")).toHaveCount(4);
    await expect(myPanel.getByRole("tab", { name: "Выучено · 0" })).toBeVisible();
    await myPanel.getByRole("button", { name: "Учить слова" }).click();
    await expect(sp.getByRole("region", { name: "Карточки" })).toBeVisible();
    if (testInfo.project.name === "desktop") await sp.screenshot({ path: testInfo.outputPath("lesson-trainer.png") });
    await sp.getByRole("button", { name: "Прервать" }).click();
    await sp.getByRole("alertdialog").getByRole("button", { name: "Прервать" }).click();
    await expect(sp.getByRole("region", { name: "Карточки" })).toHaveCount(0);

    // The teacher's "Learn words" opens the trainer on the student's screen.
    await page.getByRole("button", { name: "Словарь" }).filter({ visible: true }).first().click();
    await page.getByRole("dialog", { name: "Словарь" }).getByRole("button", { name: "Учить слова" }).click();
    await expect(page.getByText("Тренажёр открыт у учеников")).toBeVisible();
    await expect(sp.getByRole("region", { name: "Карточки" })).toBeVisible();
    await sp.getByRole("button", { name: "Прервать" }).click();
    await sp.getByRole("alertdialog").getByRole("button", { name: "Прервать" }).click();

    // Back in the Dictionary: both words; search; edit; delete.
    await sp.goto("/ru/vocabulary");
    await expect(sp.getByText("4 слова из всех классов").filter({ visible: true })).toBeVisible();
    const orange = words.getByRole("listitem").filter({ hasText: "orange" });
    await expect(orange).toContainText("/ˈɒr.ɪndʒ/");
    await expect(orange).toContainText("апельсин");
    await sp.getByRole("searchbox", { name: "Найти слово или перевод" }).fill("яблок");
    await expect(words.getByRole("listitem")).toHaveCount(1);
    await sp.getByRole("searchbox", { name: "Найти слово или перевод" }).fill("");
    await orange.getByRole("button", { name: "Действия со словом «orange»" }).click();
    await sp.getByRole("menuitem", { name: "Изменить" }).click();
    const edit = sp.getByRole("dialog", { name: "Изменить слово" });
    await edit.getByLabel("Пример").fill("Oranges are sweet.");
    await edit.getByRole("button", { name: "Сохранить" }).click();
    await expect(orange).toContainText("Oranges are sweet.");
    await apple.getByRole("button", { name: "Действия со словом «apple»" }).click();
    await sp.getByRole("menuitem", { name: "Удалить" }).click();
    await sp.getByRole("alertdialog").getByRole("button", { name: "Удалить" }).click();
    await expect(apple).toHaveCount(0);

    // Adding the same word again: it is already there.
    await sp.getByRole("button", { name: "Добавить слово" }).click();
    const again = sp.getByRole("dialog", { name: "Новое слово" });
    await again.getByLabel("Слово или фраза").fill("Orange");
    await again.getByRole("button", { name: "Добавить в словарь" }).click();
    await expect(sp.getByText("«Orange» уже есть в словаре")).toBeVisible();

    // Nobody adds to someone else's dictionary or reads it.
    const as = createClient(url!, anonKey!, { auth: { persistSession: false } });
    await as.auth.signInWithPassword({ email: pupil.email, password: pupil.password });
    const { error: forged } = await as.from("vocabulary").insert({ student_id: other.id, term: "spam", language: "en" });
    expect(forged).not.toBeNull();
    await db.from("vocabulary").insert({ student_id: other.id, term: "secret", language: "en", added_by: other.id });
    const { data: seen } = await as.from("vocabulary").select("term");
    expect(seen!.map((w) => w.term).sort()).toEqual(["morning", "orange", "story"]);

    await sp.context().close();
  });
});
