import { test, expect } from "@playwright/test";
import { osEnabled, osLinks, osSourceFrom, osParentEnquiry, osWebsiteEnquiry, osDemoSlots, OsUnavailable, sitePortals } from "@/lib/os";

type Call = { url: string; init: RequestInit };
function fakeFetch(reply: (url: string) => { status: number; body: unknown }) {
  const calls: Call[] = [];
  const real = globalThis.fetch;
  globalThis.fetch = (async (url: string | URL, init: RequestInit = {}) => {
    calls.push({ url: String(url), init });
    const r = reply(String(url));
    return new Response(JSON.stringify(r.body), { status: r.status, headers: { "content-type": "application/json" } });
  }) as typeof fetch;
  return { calls, restore: () => { globalThis.fetch = real; } };
}
const env = (vars: Record<string, string | undefined>) => {
  const before: Record<string, string | undefined> = {};
  for (const [k, v] of Object.entries(vars)) { before[k] = process.env[k]; if (v === undefined) delete process.env[k]; else process.env[k] = v; }
  return () => { for (const [k, v] of Object.entries(before)) { if (v === undefined) delete process.env[k]; else process.env[k] = v; } };
};

test("OS mode is on by default (os.robokalam.in, org rk) and off with OS_URL=off", () => {
  let undo = env({ OS_URL: undefined, OS_ORG: undefined });
  expect(osEnabled()).toBe(true);
  expect(osLinks.login()).toBe("https://os.robokalam.in/login");
  expect(osLinks.bookDemo("courses")).toBe("https://os.robokalam.in/book-demo/rk?utm_source=website&utm_medium=courses");
  expect(osLinks.verify("RK-AB12")).toBe("https://os.robokalam.in/verify/RK-AB12");
  expect(osLinks.event("science-day")).toBe("https://os.robokalam.in/events/rk/science-day");
  undo();
  undo = env({ OS_URL: "off" });
  expect(osEnabled()).toBe(false);
  undo();
});

test("source tags carry the page and campaign, with only characters the OS accepts", () => {
  const req = new Request("https://robokalam.com/api/leads", { headers: { referer: "https://robokalam.com/locations/warangal?utm_campaign=diwali<script>" } });
  expect(osSourceFrom(req, "learner")).toEqual({ source: "website:learner /locations/warangal", campaign: "diwaliscript" });
});

test("a parent enquiry becomes an OS public enquiry: placeholder child, grade from age band, visitor IP passed on", async () => {
  const undo = env({ OS_URL: undefined, OS_ORG: undefined });
  const f = fakeFetch(() => ({ status: 201, body: { ok: true, data: { received: true } } }));
  try {
    const r = await osParentEnquiry({ parentName: "Anita Rao", phone: "+919876543210", email: "anita@example.com", childAgeBand: "9-11", interest: "robotics", message: "Hi", source: "website:learner /learn" }, "203.0.113.7");
    expect(r.ok).toBe(true);
    expect(f.calls).toHaveLength(1);
    expect(f.calls[0].url).toBe("https://os.robokalam.in/api/public/demo/rk/enquire");
    const body = JSON.parse(String(f.calls[0].init.body));
    expect(body).toMatchObject({ child_name: "Child of Anita Rao", parent_name: "Anita Rao", mobile: "9876543210", email: "anita@example.com", grade: 5, interest: "robotics", source: "website:learner /learn" });
    expect((f.calls[0].init.headers as Record<string, string>)["x-forwarded-for"]).toBe("203.0.113.7");
    expect((f.calls[0].init.headers as Record<string, string>).authorization).toBeUndefined();
  } finally { f.restore(); undo(); }
});

test("an OS that is down or unreachable is reported, never silently ignored", async () => {
  const undo = env({ OS_URL: undefined });
  const f = fakeFetch(() => ({ status: 502, body: {} }));
  try {
    await expect(osParentEnquiry({ parentName: "Ravi K", phone: "+919876543210", source: "website" })).rejects.toBeInstanceOf(OsUnavailable);
  } finally { f.restore(); undo(); }
});

test("school, Kalamite, contact and newsletter enquiries need the API key, then become a labelled contact and a website_enquiry event", async () => {
  let undo = env({ OS_API_KEY: undefined });
  await expect(osWebsiteEnquiry({ kind: "school", phone: "+919876543210", data: {} })).rejects.toBeInstanceOf(OsUnavailable);
  undo();
  undo = env({ OS_API_KEY: "rkos_live_test", OS_URL: undefined });
  const f = fakeFetch((url) => ({ status: url.endsWith("/contacts") ? 201 : 202, body: { ok: true, data: {} } }));
  try {
    await osWebsiteEnquiry({ kind: "school", name: "Mrs Iyer", phone: "+919876543210", email: "p@school.in", city: "Warangal", data: { institution: "Green Valley School", students: 900, empty: "" } });
    expect(f.calls.map((c) => c.url)).toEqual(["https://os.robokalam.in/api/v1/contacts", "https://os.robokalam.in/api/v1/events"]);
    expect((f.calls[0].init.headers as Record<string, string>).authorization).toBe("Bearer rkos_live_test");
    expect(JSON.parse(String(f.calls[0].init.body))).toMatchObject({ phone: "+919876543210", labels: ["website", "school"] });
    const ev = JSON.parse(String(f.calls[1].init.body));
    expect(ev).toMatchObject({ name: "website_enquiry", phone: "+919876543210", data: { kind: "school", institution: "Green Valley School", students: 900, city: "Warangal" } });
    expect(ev.data.empty).toBeUndefined();
    // No phone (newsletter): the event alone.
    f.calls.length = 0;
    await osWebsiteEnquiry({ kind: "newsletter", email: "a@b.in", data: { adult_confirmed: true } });
    expect(f.calls.map((c) => c.url)).toEqual(["https://os.robokalam.in/api/v1/events"]);
  } finally { f.restore(); undo(); }
});

test("workshop listings come from the OS and hide full sessions", async () => {
  const undo = env({ OS_URL: undefined });
  const f = fakeFetch(() => ({ status: 200, body: { ok: true, data: { payments: true, whatsapp_phone: "+91 94915 84580", slots: [
    { id: "a", title: "Build Your First Robot", starts_at: "2026-12-27T11:30:00Z", ends_at: "2026-12-27T12:30:00Z", location: "Hanamkonda", online: false, price: 99, grade_min: 1, grade_max: 12, kind: "demo", seats_left: 10 },
    { id: "b", title: "Full one", starts_at: "2026-12-28T11:30:00Z", ends_at: "2026-12-28T12:30:00Z", location: "Hanamkonda", online: false, price: 99, grade_min: 1, grade_max: 12, kind: "demo", seats_left: 0 },
  ] } } }));
  try {
    const d = await osDemoSlots();
    expect(f.calls[0].url).toBe("https://os.robokalam.in/api/public/demo/rk/slots");
    expect(d?.slots.map((s) => s.id)).toEqual(["a"]);
    expect(d?.whatsapp).toBe("+91 94915 84580");
  } finally { f.restore(); undo(); }
});

test("website portals: always with OS mode off; in OS mode only with the website's own database", () => {
  let undo = env({ OS_URL: "off", DATABASE_URL: undefined });
  expect(sitePortals()).toBe(true);
  undo();
  undo = env({ OS_URL: undefined, DATABASE_URL: undefined });
  expect(sitePortals()).toBe(false);
  undo();
  undo = env({ OS_URL: undefined, DATABASE_URL: "mysql://u:p@localhost:3306/robokalam_web" });
  expect(sitePortals()).toBe(true);
  expect(osLinks.login("login-door")).toBe("https://os.robokalam.in/login?utm_source=website&utm_medium=login-door");
  undo();
});
