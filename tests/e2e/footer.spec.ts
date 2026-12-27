import { test, expect } from "@playwright/test";
import { CONTACT, SOCIAL } from "@/content/company";

test("every internal footer link opens a working page", async ({ page, request }) => {
  test.setTimeout(120_000);
  await page.goto("/");
  const hrefs = await page.locator("footer a[href^='/']").evaluateAll((as) => [...new Set(as.map((a) => (a as HTMLAnchorElement).getAttribute("href")!.split("#")[0]))]);
  expect(hrefs.length).toBeGreaterThan(30);
  const broken: string[] = [];
  for (const href of hrefs) {
    const r = await request.get(href, { maxRedirects: 5 });
    if (r.status() >= 400) broken.push(`${href} → ${r.status()}`);
  }
  expect(broken, broken.join("\n")).toEqual([]);
});

test("external footer links open safely in a new tab", async ({ page }) => {
  await page.goto("/");
  for (const a of await page.locator("footer a[href^='http']").all()) {
    await expect(a).toHaveAttribute("target", "_blank");
    await expect(a).toHaveAttribute("rel", /noopener/);
  }
});

test("visit us: one card per office, each with an icon and a Maps link", async ({ page }) => {
  await page.goto("/");
  const cards = page.locator("footer .footer-card");
  await expect(cards).toHaveCount(CONTACT.offices.length);
  for (const [i, o] of CONTACT.offices.entries()) {
    const card = cards.nth(i);
    await expect(card).toContainText(o.city);
    await expect(card.locator(".footer-card-icon svg")).toHaveCount(1);
    await expect(card.getByRole("link", { name: /Open in Maps/ })).toHaveAttribute("href", `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.line)}`);
  }
});

test("contact links dial, mail and every social profile has an icon button", async ({ page }) => {
  await page.goto("/");
  const footer = page.locator("footer");
  for (const p of CONTACT.phones) await expect(footer.locator(`a[href="tel:${p.tel}"]`)).toBeVisible();
  await expect(footer.locator(`a[href="mailto:${CONTACT.email}"]`).first()).toBeVisible();
  for (const s of SOCIAL) {
    const link = footer.getByRole("link", { name: `Robokalam on ${s.name} (opens in a new tab)` });
    await expect(link).toHaveAttribute("href", s.href);
    await expect(link.locator("svg")).toHaveCount(1);
  }
});

test("franchises are listed apart from the three offices", async ({ page }) => {
  await page.goto("/");
  const footer = page.locator("footer");
  await expect(footer.locator(".footer-franchise")).toHaveCount(2);
  await expect(footer.locator(".footer-franchise").first()).toHaveText("Robokalam CO");
  await expect(footer.getByRole("link", { name: "Robokalam Technologies – Warangal" })).toHaveAttribute("href", "/locations/warangal");
  await expect(footer.locator(".footer-card")).toHaveCount(3);
});

test("region menu closes by itself after a choice, on an outside tap and on Escape", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/contact");
  const menu = page.locator('header details:has([aria-label="Choose your region"])');
  const summary = menu.locator("summary");
  await summary.click();
  await expect(menu).toHaveAttribute("open", "");
  await menu.getByRole("button", { name: /Rest of India/ }).click();
  await expect(menu).not.toHaveAttribute("open", "");
  await expect(summary).toContainText("India");
  await expect(summary).toBeFocused();
  await summary.click();
  await page.mouse.click(200, 600);
  await expect(menu).not.toHaveAttribute("open", "");
  await summary.click();
  await page.keyboard.press("Escape");
  await expect(menu).not.toHaveAttribute("open", "");
});
