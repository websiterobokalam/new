import { test, expect } from "@playwright/test";

test("gallery leads with ECE and CSE; spotlight panels filter the bento grid", async ({ page }) => {
  await page.goto("/gallery");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("ECE and CSE");
  const grid = page.locator("#photos");
  const tiles = grid.locator(".pg-tile");
  const all = await tiles.count();
  expect(all).toBeGreaterThan(10);
  // The first, biggest tile is from an engineering college, not a single department's training.
  await expect(tiles.first()).toHaveClass(/pg-xl/);
  await expect(tiles.first().getByRole("button")).toHaveAccessibleName(/ECE/);
  // Pinned filters put ECE and CSE first.
  const chips = grid.getByRole("group", { name: /^Filter / }).getByRole("button");
  await expect(chips.nth(1)).toHaveText(/^ECE \d+$/);
  await expect(chips.nth(2)).toHaveText(/^CSE \d+$/);
  // A spotlight panel filters the grid and the address keeps it.
  await page.getByRole("link", { name: /^Computer Science & AI: show \d+ photos$/ }).click();
  await expect(chips.nth(2)).toHaveAttribute("aria-pressed", "true");
  expect(await tiles.count()).toBeLessThan(all);
  await expect(page).toHaveURL(/[?&]f=cse/);
});

test("a shared ?f=ece link opens the gallery filtered to ECE", async ({ page }) => {
  await page.goto("/gallery?f=ece");
  const grid = page.locator("#photos");
  await expect(grid.getByRole("button", { name: /^ECE \d+$/ })).toHaveAttribute("aria-pressed", "true");
  for (const name of await grid.locator(".pg-tile .pg-tag").allTextContents()) expect(["Colleges", "ECE"]).toContain(name);
});
