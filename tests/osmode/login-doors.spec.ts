import { test, expect } from "@playwright/test";
import { loginSchool, makeSchool, randomPhone, ownerQuery, newId } from "../helpers";

// This server runs in OS mode (OS_URL is a fake local address) with the website's own database,
// as robokalam.com does once the school and Kalamite portals are switched on.
const OS = "http://127.0.0.1:9";

test("Login opens the door page: Parents & Learners, Schools, Kalamites", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("banner").getByRole("link", { name: "Login" }).click();
  await expect(page).toHaveURL(/\/login$/);
  await expect(page.getByRole("heading", { level: 1, name: "Which door is yours?" })).toBeVisible();
  const doors = page.locator("[data-door-card]");
  await expect(doors).toHaveCount(3);
  for (const [name, href] of [["Parent & learner login", "/login/learner"], ["School login", "/login/school"], ["Kalamite login", "/login/educator"]]) {
    await expect(page.getByRole("link", { name: new RegExp(name) })).toHaveAttribute("href", href);
  }
  await expect(page.locator("[data-door='learner']")).toContainText("Opens Robokalam OS");
  await expect(page.getByRole("link", { name: "Book a Free Build Session" })).toHaveAttribute("href", "/learn/build-session");
});

test("Parents & Learners door hands off to Robokalam OS and invites new families to enrol", async ({ page }) => {
  await page.goto("/login");
  await page.getByRole("link", { name: /Parent & learner login/ }).click();
  await expect(page).toHaveURL(/\/login\/learner$/);
  await expect(page.getByRole("heading", { level: 1, name: "Your family's Robokalam home." })).toBeVisible();
  const go = page.getByRole("link", { name: /Continue to Robokalam OS/ });
  await expect(go).toHaveAttribute("href", `${OS}/login?utm_source=website&utm_medium=login-door`);
  const enrol = page.locator("[data-enrol-panel]");
  await expect(enrol).toContainText("Not a Robokalam family yet?");
  await expect(enrol.getByRole("link", { name: /Book a Free Build Session/ })).toHaveAttribute("href", "/learn/build-session");
  await expect(enrol.getByRole("link", { name: "Ask on WhatsApp" })).toHaveAttribute("href", /^https:\/\/wa\.me\/919491584580/);
  for (const t of ["Classes and timetable", "Fees and receipts", "Progress reports", "Certificates"]) await expect(page.getByRole("heading", { level: 2, name: t })).toBeVisible();
  // Nothing is collected here: families sign in on the OS.
  await expect(page.locator("input")).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Choose a different door" })).toHaveAttribute("href", "/login");
});

test("family pages under /app lead to the Parents & Learners door, never a website family account", async ({ page, request }) => {
  await page.goto("/app/consent");
  await expect(page).toHaveURL(/\/login\/learner/);
  await expect(page.locator("[data-family-door]")).toBeVisible();
  for (const path of ["/api/auth/otp/verify", "/api/auth/email/verify"]) {
    const body = path.includes("otp") ? { phone: "+91" + randomPhone(), code: "123456", door: "learner" } : { email: "parent@example.test", code: "123456", door: "learner" };
    const r = await request.post(path, { data: body });
    expect(r.status()).toBe(403);
    const j = await r.json();
    expect(JSON.stringify(j)).toContain(`${OS}/login`);
  }
});

test("Schools door opens the website's school dashboard", async ({ page }) => {
  const s = await makeSchool();
  await page.goto("/login/school");
  await expect(page.getByRole("heading", { level: 1, name: "School login" })).toBeVisible();
  await loginSchool(page, s.adminPhone, /\/app\/school$/);
  await expect(page.getByRole("navigation", { name: "School portal" })).toBeVisible();
  await expect(page.getByRole("banner").getByRole("link", { name: "My dashboard" })).toBeVisible();
});

test("Kalamites door opens the website's Kalamite login; a parent account there is sent to the OS", async ({ page }) => {
  await page.goto("/login/educator");
  await expect(page.getByRole("heading", { level: 1, name: "Kalamite login" })).toBeVisible();
  await expect(page.getByLabel("Your email")).toBeVisible();
  // An older family account on the website (from before OS mode) can't use /app: it lives on the OS now.
  const phone = randomPhone();
  await ownerQuery("INSERT INTO accounts (id, phone_e164, role) VALUES ($1, $2, 'parent')", [newId(), "+91" + phone]);
  await page.getByRole("button", { name: "Use mobile number instead" }).click();
  await page.getByLabel("Your mobile number").fill(phone);
  await page.getByRole("button", { name: "Send OTP" }).click();
  await page.getByLabel("6-digit code").fill("123456");
  const nav = page.waitForRequest((r) => r.url().startsWith(`${OS}/login`)).catch(() => null);
  await page.getByRole("button", { name: "Verify and continue" }).click();
  expect(await nav).not.toBeNull();
});
