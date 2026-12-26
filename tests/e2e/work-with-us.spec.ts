import { test, expect } from "@playwright/test";
import { audiences } from "@/content/audiences";

test("hub lists every audience and each page has its own title, FAQ schema and no sideways scroll", async ({ page }) => {
  await page.goto("/work-with-us");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Technology education");
  for (const a of audiences) await expect(page.locator(`main a[href="/work-with-us/${a.slug}"]`).first()).toBeVisible();

  for (const a of audiences) {
    await page.goto(`/work-with-us/${a.slug}`);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(a.accent);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`/work-with-us/${a.slug}$`));
    const ld = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(ld.some((j) => j.includes('"FAQPage"'))).toBe(true);
    await expect(page.getByRole("heading", { name: `Programmes for ${a.label.toLowerCase()}.` })).toBeVisible();
    await expect(page.locator("main img").first()).toBeVisible();
    const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    expect(over, a.slug).toBeLessThanOrEqual(1);
  }
});

test("the footer has a Who we work with column linking every audience", async ({ page }) => {
  await page.goto("/");
  const col = page.getByRole("navigation", { name: "Who we work with" });
  await expect(col.getByRole("link")).toHaveCount(audiences.length + 1);
  await col.getByRole("link", { name: "CSR & corporates" }).click();
  await expect(page).toHaveURL(/\/work-with-us\/csr$/);
});
