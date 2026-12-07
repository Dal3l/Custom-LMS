import type { Page } from "@playwright/test";

/**
 * A lesson tool's button. On phones the tools are behind one "Инструменты"
 * button: it is opened first. The visible copy of the tool is returned.
 */
export async function lessonTool(page: Page, name: string | RegExp) {
  const menu = page.getByRole("button", { name: "Инструменты", exact: true });
  if (await menu.isVisible()) {
    if ((await menu.getAttribute("aria-expanded")) !== "true") await menu.click();
  }
  return page.getByRole("button", { name }).filter({ visible: true }).first();
}
