import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

// The calm palette must keep text readable everywhere, including pages the content a11y suite skips.
for (const theme of ["light", "dark"] as const) {
  test(`colour contrast holds on key pages (${theme})`, async ({ page }) => {
    test.setTimeout(120_000);
    await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" });
    if (theme === "dark") await page.addInitScript(() => { try { localStorage.setItem("rk-theme", "dark"); } catch {} });
    const issues: string[] = [];
    for (const path of ["/", "/21c-lab", "/ashaer-box", "/learn", "/kalamites", "/work-with-us", "/work-with-us/schools", "/events", "/gallery", "/one-to-one", "/bootcamps"]) {
      await page.goto(path);
      const r = await new AxeBuilder({ page }).withRules(["color-contrast"]).analyze();
      for (const v of r.violations) issues.push(`${path}: ${v.nodes.slice(0, 4).map((n) => n.target.join(" ")).join(", ")}`);
    }
    expect(issues, issues.join("\n")).toEqual([]);
  });
}
