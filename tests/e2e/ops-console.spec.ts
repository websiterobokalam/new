import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { staffPage, ownerQuery, newId } from "../helpers";

const SECTIONS = ["Today", "Schools", "Kalamites", "Quality and safety", "Outreach", "Settings"];

test("Ops console: pages grouped by job, waiting items counted, overview first", async ({ browser, isMobile }) => {
  const ops = await staffPage(browser, "ops");
  const ref = "OPS" + newId().slice(0, 8).toUpperCase();
  await ownerQuery("INSERT INTO enquiries (id, ref, topic, name, email, message) VALUES ($1, $2, 'school', 'Asha Rao', 'asha@example.test', 'Please call about a lab for our school.')", [newId(), ref]);
  await ops.goto("/app/ops");
  await expect(ops.getByRole("heading", { level: 1, name: /^Good (morning|afternoon|evening)\.$/ })).toBeVisible();

  // Something waiting shows on the overview and links to its page.
  const waiting = ops.locator("[data-ops-waiting]");
  await expect(waiting.getByRole("link", { name: /Enquiries and newsletter/ })).toHaveAttribute("href", "/app/ops/enquiries");
  // Every section has a card on the overview.
  for (const s of SECTIONS.slice(1)) await expect(ops.locator("[data-ops-sections]").getByRole("heading", { level: 3, name: s })).toBeVisible();

  if (isMobile) {
    // Phones: one menu button instead of two rows of links.
    await ops.getByText("Ops menu").click();
  }
  const nav = ops.getByRole("navigation", { name: "Ops console" }).locator("visible=true").first();
  for (const s of SECTIONS) await expect(nav.getByRole("heading", { level: 2, name: s, exact: true })).toBeVisible();
  await expect(nav.getByRole("link", { name: /Overview/ })).toHaveAttribute("aria-current", "page");
  await expect(nav.getByRole("link", { name: /Enquiries and newsletter/ })).toContainText(/\d/);

  // The filter narrows the menu.
  const find = ops.getByLabel("Find an Ops page").locator("visible=true").first();
  await find.fill("payout");
  await expect(nav.getByRole("link", { name: /Payouts/ })).toBeVisible();
  await expect(nav.getByRole("link", { name: /Gigs/ })).toHaveCount(0);
  await nav.getByRole("link", { name: /Payouts/ }).click();
  await expect(ops).toHaveURL(/\/app\/ops\/payouts$/);
  await expect(ops.getByRole("heading", { level: 1, name: "Payouts" })).toBeVisible();
  // You can always tell where you are.
  if (isMobile) await expect(ops.locator("[data-ops-mobile]")).toContainText("Kalamites › Payouts");
  else {
    await expect(ops.getByRole("navigation", { name: "Breadcrumb" })).toContainText("Ops › Kalamites › Payouts");
    await expect(ops.locator("[data-ops-sidebar]").getByRole("link", { name: /Payouts/ })).toHaveAttribute("aria-current", "page");
  }
});

test("Ops console is accessible in light and dark", async ({ browser }) => {
  const ops = await staffPage(browser, "ops");
  for (const dark of [false, true]) {
    await ops.goto("/app/ops");
    if (dark) await ops.evaluate(() => document.documentElement.setAttribute("data-theme", "dark"));
    const r = await new AxeBuilder({ page: ops }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
    expect(r.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).slice(0, 3).join(", ")}`)).toEqual([]);
  }
});
