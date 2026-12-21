import { expect, type Page } from "@playwright/test";

/**
 * A lesson tool's button. On phones the tools are behind one "Инструменты"
 * button: it is opened first. The visible copy of the tool is returned.
 * Waits for the lesson to show its tools (the page may still be loading).
 */
export async function lessonTool(page: Page, name: string | RegExp) {
  const menu = page.getByRole("button", { name: "Инструменты", exact: true });
  const tool = page.getByRole("button", { name }).filter({ visible: true }).first();
  await expect(menu.or(tool).first()).toBeVisible({ timeout: 20_000 });
  if (!(await tool.isVisible()) && (await menu.isVisible())) {
    if ((await menu.getAttribute("aria-expanded")) !== "true") await menu.click();
  }
  return tool;
}
