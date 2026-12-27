import { test, expect, type Page } from "@playwright/test";

const regionMenu = (page: Page) => page.locator('header details:has([aria-label="Choose your region"])');
const mainMenu = (page: Page) => page.locator('header details:has(nav[aria-label="Mobile menu"])');
const isOpen = (menu: ReturnType<typeof regionMenu>) => menu.evaluate((d) => (d as HTMLDetailsElement).open);

test("phone menu closes after each link, including Solutions on the same page", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/contact");
  const menu = mainMenu(page);
  for (const [label, url] of [["Learn", /\/learn$/], ["Solutions", /\/#solutions$/], ["Solutions", /\/#solutions$/], ["Contact", /\/contact$/], ["Schools", /\/21c-lab$/]] as const) {
    await menu.locator("summary").click();
    expect(await isOpen(menu)).toBe(true);
    await menu.getByRole("link", { name: label, exact: true }).click();
    await expect(page).toHaveURL(url);
    await expect.poll(() => isOpen(menu)).toBe(false);
  }
});

test("phone menu closes on an outside tap and on Escape", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/about");
  const menu = mainMenu(page);
  await menu.locator("summary").click();
  await page.mouse.click(30, 500);
  await expect.poll(() => isOpen(menu)).toBe(false);
  await menu.locator("summary").click();
  await page.keyboard.press("Escape");
  await expect.poll(() => isOpen(menu)).toBe(false);
  await expect(menu.locator("summary")).toBeFocused();
});

test("region menu closes after a choice, on an outside tap and on Escape", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/contact");
  const menu = regionMenu(page);
  const summary = menu.locator("summary");
  await summary.click();
  expect(await isOpen(menu)).toBe(true);
  await menu.getByRole("button", { name: /Rest of India/ }).click();
  await expect.poll(() => isOpen(menu)).toBe(false);
  await expect(summary).toContainText("India");
  await expect(summary).toBeFocused();
  await summary.click();
  await page.mouse.click(200, 600);
  await expect.poll(() => isOpen(menu)).toBe(false);
  await summary.click();
  await page.keyboard.press("Escape");
  await expect.poll(() => isOpen(menu)).toBe(false);
});

test("only one header pop-up is open at a time", async ({ page }) => {
  await page.setViewportSize({ width: 900, height: 800 });
  await page.goto("/about");
  await regionMenu(page).locator("summary").click();
  expect(await isOpen(regionMenu(page))).toBe(true);
  await mainMenu(page).locator("summary").click();
  expect(await isOpen(mainMenu(page))).toBe(true);
  await expect.poll(() => isOpen(regionMenu(page))).toBe(false);
});

test("official mascot poses appear on pages across the site", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  for (const [path, pose] of [["/about", "board"], ["/contact", "wave"], ["/faq", "idea"], ["/careers", "run"], ["/kits", "rover"], ["/bootcamps", "laptop"], ["/blog", "reading"], ["/newsletter", "reading"]] as const) {
    await page.goto(path);
    const img = page.locator(`main img[data-pose="${pose}"], img[data-pose="${pose}"]`).first();
    await expect(img, path).toBeVisible();
    expect(await img.evaluate((i) => (i as HTMLImageElement).naturalWidth), path).toBeGreaterThan(0);
  }
});
