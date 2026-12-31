import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

/** Content pages carried over from old.robokalam.com. */
const PAGES: [string, RegExp][] = [
  ["/about", /Literature of Technologies/], ["/contact", /Talk to Robokalam/], ["/faq", /Questions, answered/],
  ["/privacy", /Privacy notice/], ["/terms", /Terms and conditions/], ["/refunds", /Refund and cancellation/],
  ["/child-safety", /Child safety/], ["/careers", /future-ready schools/], ["/validate", /Validate a Robokalam certificate/],
  ["/kits", /ASHAER Box/], ["/programs", /first robot/], ["/bootcamps", /Learn today/], ["/internships", /real clients/],
  ["/blog", /Build notes from Robokalam/], ["/blog/build-a-line-following-robot", /line-following robot/], ["/locations/hyderabad", /Robotics, coding and AI in Hyderabad/], ["/locations/warangal", /Robotics, coding and AI in Warangal/], ["/events", /show what they built/], ["/partners", /Partner with Robokalam/],
  ["/studio", /Software for education/], ["/impact", /measured honestly/], ["/programs/robo-ashaers", /Robo Ashaers/],
];

test("every content page is coded, not a placeholder", async ({ request }) => {
  for (const [path, h1] of PAGES) {
    const res = await request.get(path);
    expect(res.status(), path).toBe(200);
    const html = await res.text();
    expect(html, path).toMatch(h1);
    expect(html, path).not.toContain("Coming in Phase");
    expect(html, path).not.toContain("ships in Phase 2");
  }
});

test("old external links and contact details are connected", async ({ request }) => {
  const html = (await (await request.get("/contact")).text()) + (await (await request.get("/careers")).text());
  for (const s of [
    "https://learn.robokalam.com", "https://shop.robokalam.com", "https://school.robokalam.com", "https://validate.robokalam.com",
    "app.pyjamahr.com/careers?company=Robokalam&amp;company_uuid=71BA5814DB", "linkedin.com/company/robokalam",
    "instagram.com/robokalam", "facebook.com/robokalam", "pinterest.com/robokalam", "youtube.com/@ROBOKALAM",
    "mailto:info@robokalam.com", "tel:+919666287717", "tel:+919949279869", "T-Hub Phase 2, Hitec City", "Essen, Germany", "Coimbatore",
  ]) expect(html).toContain(s);
  // External links open in a new tab and never leak the opener.
  expect(html).not.toMatch(/target="_blank"(?![^>]*rel="noopener noreferrer")/);
});

test("privacy notice: DPDP rights, no ad tracking, children protected", async ({ request }) => {
  const html = await (await request.get("/privacy")).text();
  for (const s of ["Digital Personal Data Protection Act", "Data Protection Board of India", "verifiable consent", "We do not track children", "rk_sess"]) expect(html).toContain(s);
  expect(html).not.toMatch(/networkadvertising|Ads Settings|over seven \(7\) years/);
});

test("unapproved old-site claims stay hidden", async ({ request }) => {
  const html = await (await request.get("/about")).text();
  expect(html).not.toMatch(/75%|Top 1%|since 2015|IIT Delhi/);
});

test("footer links out to the shop and learning portal in a new tab", async ({ page }) => {
  await page.goto("/about");
  const footer = page.locator("footer");
  await expect(footer.getByRole("link", { name: /^Shop/ })).toHaveAttribute("href", "https://shop.robokalam.com");
  await expect(footer.getByRole("link", { name: /^Learning portal/ })).toHaveAttribute("target", "_blank");
  await expect(footer.getByRole("link", { name: /LinkedIn/ })).toBeVisible();
});

for (const theme of ["light", "dark"] as const) {
  test(`a11y ${theme} content pages`, async ({ page }) => {
    test.setTimeout(90_000);
    await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" });
    if (theme === "dark") await page.addInitScript(() => { try { localStorage.setItem("rk-theme", "dark"); } catch {} });
    for (const path of ["/about", "/contact", "/faq", "/privacy", "/kits", "/programs", "/programs/electro-ashaers", "/careers", "/blog", "/blog/build-a-line-following-robot", "/locations", "/locations/hyderabad", "/locations/warangal", "/validate", "/validate?code=RK-AAAAA-BBBBB"]) {
      await page.goto(path);
      const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
      const issues = r.violations.map((v) => `${path} ${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(", ")}`);
      expect(issues, issues.join("\n")).toEqual([]);
    }
  });
}

test("blog: posts, RSS and article markup", async ({ request }) => {
  const rss = await request.get("/blog/rss.xml");
  expect(rss.headers()["content-type"]).toContain("rss");
  expect(await rss.text()).toContain("/blog/robotics-classes-for-kids-in-hyderabad");
  const html = await (await request.get("/blog/robotics-classes-for-kids-in-hyderabad")).text();
  for (const s of ['"@type":"BlogPosting"', '"@type":"BreadcrumbList"', 'rel="canonical" href="https://robokalam.com/blog/robotics-classes-for-kids-in-hyderabad"', 'property="og:type" content="article"']) expect(html).toContain(s);
  expect((await request.get("/stories", { maxRedirects: 0 })).headers().location).toMatch(/\/blog$/);
});

test("local SEO: Hyderabad and Warangal", async ({ request }) => {
  const hyd = await (await request.get("/locations/hyderabad")).text();
  for (const s of ['"LocalBusiness"', '"postalCode":"500081"', 'name="geo.placename" content="Hyderabad"', '"@type":"FAQPage"', "Gachibowli"]) expect(hyd).toContain(s);
  const wgl = await (await request.get("/locations/warangal")).text();
  for (const s of ['"EducationalOrganization"', 'content="Warangal"', "Hanamkonda", "Kazipet"]) expect(wgl).toContain(s);
  // No Warangal office: its own markup must never invent an address.
  const ld = [...wgl.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
  const city = ld.find((x) => x.name === "Robokalam Warangal");
  expect(city).toBeTruthy();
  expect(city.address).toBeUndefined();
  const map = await (await request.get("/sitemap.xml")).text();
  for (const s of ["/locations/hyderabad", "/locations/warangal", "/blog/build-a-line-following-robot"]) expect(map).toContain(s);
});

test("footer has a separate Blog link", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("footer").getByRole("link", { name: "Blog", exact: true })).toHaveAttribute("href", "/blog");
});

test("light theme by default, even when the device prefers dark; dark is opt-in from the footer", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.locator("header").getByRole("button", { name: /theme/i })).toHaveCount(0);
  const sw = page.locator("footer").getByRole("switch", { name: "Dark theme" });
  await expect(sw).toBeEnabled();
  await sw.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.locator("footer").getByRole("switch", { name: "Dark theme" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("blog: local posts have a credited cover photo, a summary and their sources", async ({ page }) => {
  await page.goto("/blog/ramappa-floating-bricks-engineering-for-kids");
  await expect(page.getByRole("heading", { level: 1, name: /Ramappa's floating bricks/ })).toBeVisible();
  await expect(page.locator("header figure img")).toHaveAttribute("src", /\/images\/real\/science-day-warangal/);
  await expect(page.locator("header figcaption")).toContainText("Photo: Robokalam");
  await expect(page.getByRole("complementary", { name: "In short" })).toContainText("UNESCO");
  const sources = page.getByRole("region", { name: "Sources" });
  await expect(sources.getByRole("link", { name: /UNESCO World Heritage List/ })).toHaveAttribute("href", "https://whc.unesco.org/en/list/1570");
  await page.goto("/blog");
  await expect(page.getByRole("link", { name: /How does a Hyderabad Metro train know when to stop/ }).locator("img")).toBeVisible();
});

test("blog: photos by others show their author, licence and source", async ({ page }) => {
  await page.goto("/blog/golconda-clap-science-of-sound-arduino");
  const fig = page.locator("figure", { has: page.locator('img[src^="/images/media/golconda-arcade"]') });
  await expect(fig.getByRole("link", { name: "Rajeshodayanchal" })).toHaveAttribute("href", "https://commons.wikimedia.org/wiki/File:00-Golconda-Fort-Hyderabad_04.jpg");
  await expect(fig.getByRole("link", { name: "CC BY-SA 4.0" })).toHaveAttribute("href", "https://creativecommons.org/licenses/by-sa/4.0/");
  await expect(fig.locator("figcaption")).toContainText("via Wikimedia Commons");
});

test("21C Lab: the curriculum ladder shows every step with its new worlds", async ({ page }) => {
  await page.goto("/21c-lab");
  const ladder = page.getByRole("list", { name: "Curriculum ladder, Class 1 to Class 12" });
  await expect(ladder.locator(":scope > li")).toHaveCount(5);
  await expect(ladder.getByRole("link", { name: "Electro Ashaers" })).toHaveAttribute("href", "/programs/electro-ashaers");
  await expect(ladder.getByRole("list", { name: "Worlds at step 5" })).toContainText("AI· new");
});

test("schools: awards, certifications and alumni logos show with captions", async ({ page }) => {
  for (const path of ["/", "/21c-lab"]) {
    await page.goto(path);
    const awards = page.getByRole("list", { name: "Awards and certifications" });
    await expect(awards.getByRole("listitem")).toHaveCount(5);
    await expect(awards.getByText("DPIIT-recognised startup")).toBeVisible();
    await expect(awards.getByText("ISO 9001:2015 certified")).toBeVisible();
    await expect(page.getByRole("list", { name: "Universities our team studied at" }).getByRole("img", { name: "University of Liverpool" })).toBeVisible();
    await expect(page.getByRole("list", { name: "Companies our team worked at" }).getByRole("listitem")).toHaveCount(2);
  }
});

test("ASHAER Science Box: 12 experiments for every class, switchable by tab", async ({ page }) => {
  await page.goto("/ashaer-box");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("science lab in a box");
  const tabs = page.getByRole("tab");
  await expect(tabs).toHaveCount(12);
  await expect(page.getByRole("tabpanel")).toHaveCount(1);
  await expect(page.getByRole("tabpanel")).toContainText("Invisible Ink");
  await page.getByRole("tab", { name: "10th" }).click();
  await expect(page.getByRole("tab", { name: "10th" })).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("tabpanel")).toContainText("Defects of Vision");
  await page.getByRole("tab", { name: "10th" }).press("ArrowLeft");
  await expect(page.getByRole("tab", { name: "9th" })).toBeFocused();
  await expect(page.getByRole("tabpanel")).toContainText("Archimedes");
  // Every class's list is in the server HTML for search engines.
  const html = await (await page.request.get("/ashaer-box")).text();
  for (const x of ["Soap Making", "Kaleidoscope &amp; Helicopter", "Electroplating", "Microscope"]) expect(html).toContain(x);
});

test("21C Lab: modules, session plan, room checklist and plans from the school proposal", async ({ page }) => {
  await page.goto("/21c-lab");
  await expect(page.getByRole("heading", { name: "Four modules. 25 hours each." })).toBeVisible();
  await expect(page.getByRole("list", { name: "Session plan" }).getByRole("listitem")).toHaveCount(5);
  await expect(page.getByRole("table")).toContainText("At least 30 Mbps");
  for (const p of ["Explorer", "Innovator", "Visionary"]) await expect(page.locator("#plans").getByRole("heading", { name: p })).toBeVisible();
  await expect(page.locator("#plans")).not.toContainText("₹");
  await expect(page.getByRole("link", { name: "See every experiment" })).toHaveAttribute("href", "/ashaer-box");
});

test("home: hero buttons open About; strip highlights STEM without cities; awards and alumni are separate sections", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: "Innovation Ecosystem", exact: true })).toHaveAttribute("href", "/about#who-we-are");
  await expect(page.getByRole("link", { name: "View Vision", exact: true })).toHaveAttribute("href", "/about#vision");
  const strip = page.getByLabel("What Robokalam brings");
  await expect(strip).not.toContainText("Hyderabad");
  await expect(strip.locator(".hero-strip-hi")).toHaveText("STEM Curriculum");
  // First section: awards only. The alumni wall is its own section further down the page.
  const awards = page.locator("#recognition");
  await expect(awards.getByRole("heading", { level: 2 })).toHaveText("Recognised. Certified.");
  await expect(awards.getByRole("list", { name: "Universities our team studied at" })).toHaveCount(0);
  const alumni = page.locator("#alumni");
  await expect(alumni.getByRole("heading", { level: 2 })).toHaveText("Built by global alumni.");
  await expect(alumni.getByRole("list", { name: "Awards and certifications" })).toHaveCount(0);
  const [a, b] = await Promise.all([awards.boundingBox(), alumni.boundingBox()]);
  expect(b!.y - a!.y).toBeGreaterThan(2000);
  // The buttons land on those parts of About.
  await page.goto("/about#vision");
  await expect(page.locator("#vision")).toContainText("Empower young minds");
  await expect(page.locator("#who-we-are")).toContainText("AADHYA");
});
