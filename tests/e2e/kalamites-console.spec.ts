import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { applyAsFellow, staffPage } from "../helpers";

test("Kalamite portal: same nine pages, grouped, each with a one-line note", async ({ page, isMobile }) => {
  await applyAsFellow(page);
  // Light unless the visitor turned on dark mode.
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.locator("[data-kalamites=kalamite]")).toBeVisible();
  if (isMobile) await page.getByText("Menu", { exact: true }).click();
  const nav = page.getByRole("navigation", { name: "Kalamite portal" }).locator("visible=true").first();
  for (const g of ["Today", "Teach and earn", "Grow", "Inbox and help"]) await expect(nav.getByRole("heading", { level: 2, name: g })).toBeVisible();
  for (const l of ["Home", "Gig board", "Earnings", "Growth", "My course", "Ambassador", "Messages", "Support", "Email"]) await expect(nav.getByRole("link", { name: l, exact: true })).toBeVisible();
  await expect(nav.getByRole("link", { name: "Home", exact: true })).toHaveAttribute("aria-current", "page");
  await expect(nav.getByRole("link", { name: "Gig board", exact: true })).toContainText("Teaching work offered to you");
  await nav.getByRole("link", { name: "Earnings", exact: true }).click();
  await expect(page).toHaveURL(/\/app\/fellow\/earnings$/);
  await expect(page.getByRole("heading", { level: 2, name: "Quick actions" })).toHaveCount(0);
});

test("Ops Campus Ambassadors: status tabs and search narrow the list", async ({ browser }) => {
  const ops = await staffPage(browser, "ops");
  await ops.goto("/app/ops/ambassadors");
  await expect(ops.getByRole("list", { name: "Recruitment at a glance" })).toContainText("Waiting for review");
  const tabs = ops.getByRole("navigation", { name: "Filter by status" });
  await tabs.getByRole("link", { name: /^Active/ }).click();
  await expect(ops).toHaveURL(/status=active/);
  await expect(tabs.getByRole("link", { name: /^Active/ })).toHaveAttribute("aria-current", "page");
  await ops.getByLabel("Search ambassadors by name, college or code").fill("zz-nobody-matches");
  await ops.keyboard.press("Enter");
  await expect(ops).toHaveURL(/q=zz-nobody-matches/);
  await expect(ops.getByText(/No ambassadors match this filter|No applications yet/)).toBeVisible();
});

test("first-visit tour: explains each part, can go back, can be skipped, reopens on request", async ({ page }) => {
  await applyAsFellow(page);
  // In tests the tour doesn't open by itself (APP_TOUR_AUTO=off); "Take the tour" opens it.
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.getByRole("button", { name: "Take the tour" }).locator("visible=true").first().click();
  const tour = page.getByRole("dialog", { name: "Welcome to Kalamites" });
  await expect(tour).toContainText("Step 1 of 6");
  // Let the pop-in animation finish so the contrast check sees the final colours.
  await page.waitForFunction(() => (document.querySelector("[data-tour]")?.getAnimations({ subtree: true }) ?? []).every((x) => x.playState !== "running"));
  const axe = await new AxeBuilder({ page }).include("[data-tour]").withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
  expect(axe.violations.map((v) => v.id)).toEqual([]);
  await tour.getByRole("button", { name: "Next" }).click();
  await expect(page.getByRole("dialog", { name: "Home: your path to teaching" })).toContainText("nine steps");
  await page.getByRole("dialog").getByRole("button", { name: "Back" }).click();
  await expect(page.getByRole("dialog", { name: "Welcome to Kalamites" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  expect(await page.evaluate(() => localStorage.getItem("rk-tour-kalamite-v1"))).toBe("done");
});

test("Kalamite pages follow dark mode when it's switched on", async ({ browser }) => {
  const ctx = await browser.newContext();
  await ctx.addInitScript(() => { try { localStorage.setItem("rk-theme", "dark"); } catch {} });
  const page = await ctx.newPage();
  await applyAsFellow(page);
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  const bg = await page.locator("[data-kalamites]").evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(bg).toBe("rgb(14, 17, 23)");
});
