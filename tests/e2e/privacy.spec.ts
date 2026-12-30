import { test, expect } from "@playwright/test";

/**
 * DPDP Act: no personal data leaves the visitor's browser before they agree.
 * A first visit, with no click on any consent button, must make no request to
 * any other site, set no cookies and start no tracker. The Content-Security-
 * Policy must also stop trackers that someone adds later (Hotjar, Meta pixel).
 */

const PAGES = ["/", "/21c-lab", "/ashaer-box", "/learn", "/kalamites", "/blog", "/one-to-one", "/events", "/gallery", "/work-with-us", "/locations/hyderabad"];
const own = (u: string) => { const h = new URL(u).hostname; return h === "localhost" || h === "127.0.0.1"; };

test.describe("privacy before consent", () => {
  for (const path of PAGES) {
    test(`${path}: no third-party requests, cookies or trackers on a first visit`, async ({ page, context }) => {
      await page.addInitScript(() => {
        (window as unknown as { __csp: string[] }).__csp = [];
        document.addEventListener("securitypolicyviolation", (e) => (window as unknown as { __csp: string[] }).__csp.push(`${e.violatedDirective} ${e.blockedURI}`));
      });
      const outside: string[] = [];
      page.on("request", (r) => { if (r.url().startsWith("http") && !own(r.url())) outside.push(r.url()); });
      await page.goto(path, { waitUntil: "networkidle" });
      await page.mouse.wheel(0, 3000);
      await page.waitForTimeout(1500);
      expect(outside, "requests to other sites before consent").toEqual([]);
      expect((await context.cookies()).map((c) => c.name), "cookies before consent").toEqual([]);
      const g = await page.evaluate(() => ({ hj: typeof (window as never)["hj"], fbq: typeof (window as never)["fbq"], gtag: typeof (window as never)["gtag"], clarity: typeof (window as never)["clarity"] }));
      expect(g).toEqual({ hj: "undefined", fbq: "undefined", gtag: "undefined", clarity: "undefined" });
      // Our own pages must not trip our own policy.
      expect(await page.evaluate(() => (window as unknown as { __csp: string[] }).__csp)).toEqual([]);
    });
  }
});

test("security policy only allows our site, Razorpay and consented Google Analytics", async ({ request }) => {
  const res = await request.get("/");
  const csp = res.headers()["content-security-policy"] ?? "";
  expect(csp).toContain("default-src 'self'");
  for (const d of ["script-src", "connect-src", "img-src", "frame-src"]) expect(csp).toContain(d);
  expect(csp).not.toMatch(/hotjar|facebook|fbcdn|clarity\.ms|doubleclick|\*\s|https:\s|https:;/);
});

test("trackers added later are blocked by the browser", async ({ page }) => {
  await page.goto("/");
  const blocked = await page.evaluate(async () => {
    const urls = ["https://static.hotjar.com/c/hotjar-1.js?sv=6", "https://connect.facebook.net/en_US/fbevents.js"];
    const seen: string[] = [];
    document.addEventListener("securitypolicyviolation", (e) => seen.push(e.blockedURI));
    for (const src of urls) {
      const s = document.createElement("script");
      s.src = src;
      await new Promise((done) => { s.onerror = done; s.onload = done; document.head.appendChild(s); setTimeout(done, 3000); });
    }
    const img = new Image(); img.src = "https://www.facebook.com/tr?id=1&ev=PageView";
    await new Promise((r) => setTimeout(r, 500));
    return seen;
  });
  expect(blocked.some((u) => u.includes("hotjar"))).toBe(true);
  expect(blocked.some((u) => u.includes("connect.facebook.net"))).toBe(true);
  expect(blocked.some((u) => u.includes("facebook.com/tr"))).toBe(true);
});

test("security headers: HTTPS only, opener policy, no payment or camera access for others", async ({ request }) => {
  const h = (await request.get("/")).headers();
  expect(h["strict-transport-security"]).toMatch(/max-age=31536000/);
  expect(h["cross-origin-opener-policy"]).toBe("same-origin-allow-popups");
  expect(h["permissions-policy"]).toContain("camera=()");
  expect(h["content-security-policy"]).toContain("form-action 'self'");
  expect(h["x-powered-by"]).toBeUndefined();
});

test("other sites cannot submit forms to our API in a visitor's name", async ({ request }) => {
  const data = { email: "csrf-check@example.com" };
  const cases: Record<string, string>[] = [{ "sec-fetch-site": "cross-site" }, { "sec-fetch-site": "same-site" }, { origin: "https://evil.example" }, { origin: "https://shop.robokalam.com" }];
  for (const headers of cases) {
    const r = await request.post("/api/newsletter", { data, headers });
    expect(r.status(), JSON.stringify(headers)).toBe(403);
  }
  // Our own pages, and server-to-server calls with no browser headers, still work.
  const own = await request.post("/api/newsletter", { data, headers: { "sec-fetch-site": "same-origin" } });
  expect(own.status()).not.toBe(403);
});

test("security.txt tells researchers how to report a problem", async ({ request }) => {
  const r = await request.get("/.well-known/security.txt");
  expect(r.status()).toBe(200);
  const t = await r.text();
  expect(t).toMatch(/^Contact: mailto:/m);
  const exp = new Date(t.match(/^Expires: (.+)$/m)![1]);
  expect(exp.getTime()).toBeGreaterThan(Date.now());
});

test("page scripts have plain paths: Hostinger cannot serve a script whose path has parentheses", async ({ request }) => {
  for (const path of ["/about", "/contact", "/privacy", "/terms", "/", "/blog", "/21c-lab"]) {
    const html = await (await request.get(path)).text();
    const srcs = [...html.matchAll(/\/_next\/static\/[^"'\\ ]+\.js/g)].map((m) => m[0]);
    expect(srcs.length, path).toBeGreaterThan(0);
    expect(srcs.filter((s) => /[()]|%28|%29/.test(s)), path).toEqual([]);
  }
});
