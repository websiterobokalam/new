import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { loginSchool, makeSchool } from "../helpers";

const AXE = ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"];

test("school login: says who it's for, how it works, and what to do if sign-in fails", async ({ page }) => {
  await page.goto("/login/school");
  await expect(page.getByRole("heading", { level: 1, name: "School login" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Who signs in here" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "How signing in works" })).toBeVisible();
  const help = page.getByRole("complementary", { name: "Can't sign in?" });
  await expect(help).toContainText("People › Staff");
  await expect(help.getByRole("link", { name: "Contact us" })).toHaveAttribute("href", "/contact");
  const axe = await new AxeBuilder({ page }).include("main").withTags(AXE).analyze();
  expect(axe.violations.map((v) => v.id)).toEqual([]);
});

test("school admin: grouped menu with notes, what needs attention, and a skippable tour", async ({ page, isMobile }) => {
  const s = await makeSchool();
  await loginSchool(page, s.adminPhone, /\/app\/school$/);
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.locator("[data-kalamites=school]")).toBeVisible();
  await expect(page.getByRole("heading", { level: 2, name: "Needs your attention" })).toBeVisible();
  await expect(page.getByText("Things only your school can do. Each one links to where you do it.")).toBeVisible();

  if (isMobile) await page.locator("[data-console-mobile] summary").click();
  const nav = page.getByRole("navigation", { name: "School portal" }).locator("visible=true").first();
  for (const g of ["Today", "Classes", "Labs", "People"]) await expect(nav.getByRole("heading", { level: 2, name: g })).toBeVisible();
  for (const l of ["School home", "Timetable", "Kalamites", "Hardware tickets", "Staff", "Email"]) await expect(nav.getByRole("link", { name: new RegExp(`^${l}( \\d+ waiting)?$`) })).toBeVisible();
  await expect(nav.getByRole("link", { name: "Staff", exact: true })).toContainText("Who can sign in for your school");
  if (isMobile) await page.keyboard.press("Escape");

  await page.getByRole("button", { name: "Take the tour" }).locator("visible=true").first().click();
  const tour = page.getByRole("dialog", { name: "Welcome to your School portal" });
  await expect(tour).toContainText("Step 1 of 7");
  // Let the pop-in animation finish so the contrast check sees the final colours.
  await page.waitForFunction(() => (document.querySelector("[data-tour]")?.getAnimations({ subtree: true }) ?? []).every((x) => x.playState !== "running"));
  const axe = await new AxeBuilder({ page }).include("[data-tour]").withTags(AXE).analyze();
  expect(axe.violations.map((v) => v.id)).toEqual([]);
  await tour.getByRole("button", { name: "Next" }).click();
  await expect(page.getByRole("dialog", { name: "School home: how your labs are doing" })).toBeVisible();
  await page.getByRole("dialog").getByRole("button", { name: "Skip tour" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  expect(await page.evaluate(() => localStorage.getItem("rk-tour-school-v1"))).toBe("done");
});

test("trainer: their own menu and tour", async ({ page, isMobile }) => {
  const s = await makeSchool();
  await loginSchool(page, s.trainerPhone, /\/app\/trainer$/);
  await expect(page.locator("[data-kalamites=trainer]")).toBeVisible();
  if (isMobile) await page.locator("[data-console-mobile] summary").click();
  const nav = page.getByRole("navigation", { name: "School portal" }).locator("visible=true").first();
  for (const l of ["My week", "Kit issues", "Kalamite mentoring", "Email"]) await expect(nav.getByRole("link", { name: new RegExp(`^${l}( \\d+ waiting)?$`) })).toBeVisible();
  await expect(nav.getByRole("link", { name: "Staff", exact: true })).toHaveCount(0);
  if (isMobile) await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Take the tour" }).locator("visible=true").first().click();
  await expect(page.getByRole("dialog", { name: "Welcome to your School portal" })).toContainText("Step 1 of 5");
});
