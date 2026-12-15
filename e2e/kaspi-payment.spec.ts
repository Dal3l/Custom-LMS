import { createClient } from "@supabase/supabase-js";
import { expect as baseExpect, test, type BrowserContextOptions, type Page } from "@playwright/test";

// Paying by the Kaspi QR: a teacher whose trial is over chooses Pro for 3
// months, says "I've paid" (and keeps access while it's checked); the admin
// confirms it, and Pro is on for 3 months. Both users exist only for this test.
const secret = process.env.SUPABASE_SECRET_KEY;
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const expect = baseExpect.configure({ timeout: 20_000 });
const admin = () => createClient(url!, secret!, { auth: { persistSession: false } });
const created: string[] = [];

async function makeUser(tag: string, name: string, isAdmin: boolean) {
  const email = `e2e-tmp-${tag}-${crypto.randomUUID().slice(0, 8)}@linguaroom.test`.toLowerCase();
  const password = "temp-pass-1234";
  const { data, error } = await admin().auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { role: "teacher", full_name: name },
  });
  if (error || !data.user) throw new Error(`could not create a test user: ${error?.message}`);
  created.push(data.user.id);
  if (isAdmin) await admin().from("profiles").update({ is_admin: true }).eq("id", data.user.id);
  return { id: data.user.id, email, password };
}

async function login(page: Page, email: string, password: string) {
  await page.goto("/ru/login");
  await page.getByLabel("Электронная почта").fill(email);
  await page.getByLabel("Пароль", { exact: true }).fill(password);
  await page.getByRole("button", { name: "Войти", exact: true }).click();
  await expect(page).toHaveURL(/\/ru\/(dashboard|billing|onboarding)/);
}

test.describe("paying by the Kaspi QR", () => {
  test.skip(!secret || !url, "test accounts not configured");
  test.setTimeout(180_000);
  test.afterAll(async () => {
    if (!secret || !url) return;
    while (created.length) await admin().auth.admin.deleteUser(created.pop()!);
  });

  test("the teacher says I've paid, the admin confirms", async ({ page, browser }, testInfo) => {
    const options = testInfo.project.use as BrowserContextOptions;
    const stamp = `${Date.now()}-${testInfo.project.name}`;
    const teacher = await makeUser(`pay-${stamp}`, "Плательщик Тестовый", false);
    const boss = await makeUser(`boss-${stamp}`, "Админ Тестовый", true);
    // The trial is over.
    await admin().from("subscriptions").update({ trial_ends_at: new Date(Date.now() - 86_400_000).toISOString() }).eq("teacher_id", teacher.id);

    await login(page, teacher.email, teacher.password);
    await page.goto("/ru/billing");
    await page.getByRole("radio", { name: /3 месяца/ }).click();
    // Pro is the second card.
    await page.getByRole("button", { name: "Оплатить" }).nth(1).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog.getByText("Pro · 3 месяца")).toBeVisible();
    await expect(dialog.getByText(/25\s620\s₸/).first()).toBeVisible();
    // The Kaspi QR; on a phone also a button that opens Kaspi (the QR can't be scanned from the same screen).
    await expect(dialog.getByRole("img", { name: "QR-код Kaspi для оплаты" })).toBeVisible();
    await expect(dialog.getByText("Получатель в Kaspi: ИП YOUWELEAR")).toBeVisible();
    const openKaspi = dialog.getByRole("link", { name: "Открыть Kaspi" });
    if (testInfo.project.name === "phone") await expect(openKaspi).toHaveAttribute("href", /^https:\/\/qr\.kaspi\.kz\//);
    else await expect(openKaspi).toBeHidden();
    await page.screenshot({ path: testInfo.outputPath("pay-dialog.png") });
    // Its own name: the desktop and phone runs go side by side, and the admin sees both requests.
    const payer = `Тест ${testInfo.project.name}`;
    await dialog.getByLabel("Имя отправителя в Kaspi").fill(payer);
    await dialog.getByRole("button", { name: "Я оплатил" }).click();
    await expect(page.getByText("Оплата проверяется")).toBeVisible();
    // Access stays open while the payment is checked.
    await page.goto("/ru/dashboard");
    await expect(page.getByText("Доступ приостановлен")).toHaveCount(0);

    // The admin confirms.
    const ap = await (await browser.newContext(options)).newPage();
    await login(ap, boss.email, boss.password);
    await ap.goto("/ru/admin");
    const card = ap.locator("section").filter({ hasText: "Заявки на оплату" });
    // visible only: while the page streams in, a hidden copy of a part can exist for a moment
    const row = card.locator('[data-slot="card"]').filter({ hasText: `Имя в Kaspi: ${payer}`, visible: true });
    await expect(row).toBeVisible();
    await expect(row.getByText(/Pro · 3 месяца · 25\s620\s₸/)).toBeVisible();
    if (testInfo.project.name === "desktop") await ap.screenshot({ path: testInfo.outputPath("admin-payments.png") });
    await row.getByRole("button", { name: "Подтвердить" }).click();
    await expect(ap.getByText("Тариф включён")).toBeVisible();

    const { data: sub } = await admin().from("subscriptions").select("plan, paid_until").eq("teacher_id", teacher.id).single();
    baseExpect(sub!.plan).toBe("pro");
    const daysPaid = (new Date(sub!.paid_until!).getTime() - Date.now()) / 86_400_000;
    baseExpect(daysPaid).toBeGreaterThan(85);
    baseExpect(daysPaid).toBeLessThan(95);

    // The admin sees the payment in the teacher's detailed activity.
    await ap.reload();
    const teachers = ap.locator("section").filter({ has: ap.getByRole("heading", { name: /Учител/ }) });
    await teachers.getByRole("textbox").fill(teacher.email);
    const teacherCard = teachers.locator('[data-slot="card"]').filter({ hasText: teacher.email, visible: true });
    await teacherCard.getByRole("button", { name: "Подробнее" }).click();
    await expect(teacherCard.getByText("Оплат подтверждено")).toBeVisible();
    await expect(teacherCard.getByText(/25\s620\s₸/)).toBeVisible();
    if (testInfo.project.name === "desktop") await ap.screenshot({ path: testInfo.outputPath("admin-activity.png"), fullPage: true });

    await page.goto("/ru/billing");
    await expect(page.getByText(/Тариф «Pro» оплачен до/).filter({ visible: true })).toBeVisible();
    await expect(page.getByText("Оплата проверяется")).toHaveCount(0);
  });

  test("a rejected payment takes the extra hours back", async ({ page }, testInfo) => {
    const stamp = `${Date.now()}-${testInfo.project.name}`;
    const teacher = await makeUser(`rej-${stamp}`, "Отказ Тестовый", false);
    const over = new Date(Date.now() - 86_400_000).toISOString();
    await admin().from("subscriptions").update({ trial_ends_at: over }).eq("teacher_id", teacher.id);
    await login(page, teacher.email, teacher.password);
    await page.goto("/ru/billing");
    await page.getByRole("button", { name: "Оплатить" }).first().click();
    await page.getByRole("dialog").getByLabel("Имя отправителя в Kaspi").fill("Тест О.");
    await page.getByRole("dialog").getByRole("button", { name: "Я оплатил" }).click();
    await expect(page.getByText("Оплата проверяется")).toBeVisible();

    // The admin rejects (straight in the database: the button is tested above).
    const { data: req } = await admin().from("payment_requests").select("id, grace_from").eq("teacher_id", teacher.id).single();
    baseExpect(req!.grace_from).not.toBeNull();
    await admin().from("payment_requests").update({ status: "rejected", decided_at: new Date().toISOString() }).eq("id", req!.id);
    await page.reload();
    await expect(page.getByText("Оплата не найдена").filter({ visible: true })).toBeVisible();
  });
});
