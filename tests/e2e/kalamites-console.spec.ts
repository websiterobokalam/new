import { test, expect } from "@playwright/test";
import { applyAsFellow, staffPage } from "../helpers";

test("Kalamite portal: same nine pages, grouped, in the Kalamites look", async ({ page, isMobile }) => {
  await applyAsFellow(page);
  await expect(page.locator("[data-kalamites=kalamite]")).toHaveAttribute("data-theme", "dark");
  if (isMobile) await page.getByText("Menu", { exact: true }).click();
  const nav = page.getByRole("navigation", { name: "Kalamite portal" }).locator("visible=true").first();
  for (const g of ["Today", "Teach and earn", "Grow", "Inbox and help"]) await expect(nav.getByRole("heading", { level: 2, name: g })).toBeVisible();
  for (const l of ["Home", "Gig board", "Earnings", "Growth", "My course", "Ambassador", "Messages", "Support", "Email"]) await expect(nav.getByRole("link", { name: l, exact: true })).toBeVisible();
  await expect(nav.getByRole("link", { name: "Home", exact: true })).toHaveAttribute("aria-current", "page");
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
