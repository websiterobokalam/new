/**
 * The bridge to Robokalam OS (os.robokalam.in), which holds every learner, lead,
 * booking and certificate. This website keeps no data of its own when OS mode
 * is on: forms are forwarded server-to-server, sign-in and bookings open the OS,
 * and listings are read from the OS's public API.
 *
 * Settings (server-only, read at request time):
 *   OS_URL      https://os.robokalam.in by default; "off" turns OS mode off
 *               (the test suite does this to exercise the website's own flows).
 *   OS_ORG      the organization's slug on the OS: "rk" by default.
 *   OS_API_KEY  a developer key (rkos_live_…) with contacts:write and events:write,
 *               needed for school, Kalamite, contact and newsletter enquiries.
 *               Parent enquiries use the OS's public enquiry endpoint and need no key.
 */

export const osUrl = () => (process.env.OS_URL ?? "https://os.robokalam.in").replace(/\/+$/, "");
export const osEnabled = () => !["off", "false", "0", ""].includes((process.env.OS_URL ?? "https://os.robokalam.in").trim().toLowerCase());
export const osOrg = () => (process.env.OS_ORG ?? "rk").trim() || "rk";
export const osHasKey = () => /^rkos_\w+/.test(process.env.OS_API_KEY ?? "");

/**
 * The website's own portals for schools (admins, trainers), Kalamites and Robokalam staff.
 * Families always use the OS. In OS mode the portals run only when the website has its own
 * database (DATABASE_URL: a separate database on the same MySQL server as the OS, never the
 * OS's own database, whose table names clash). With OS mode off, everything is on the website.
 */
export const sitePortals = () => !osEnabled() || !!process.env.DATABASE_URL?.trim();

/** Roles that use the website's portals; every other account is a family account, which lives on the OS. */
export const PORTAL_ROLES = ["school_admin", "trainer", "fellow", "ops", "safeguarding"] as const;

/** Tags the OS uses for attribution (it keeps utm_* on the booking link). */
function withUtm(url: string, medium: string, campaign?: string) {
  const u = new URL(url);
  u.searchParams.set("utm_source", "website");
  u.searchParams.set("utm_medium", medium);
  if (campaign) u.searchParams.set("utm_campaign", campaign);
  return u.toString();
}

export const osLinks = {
  login: (medium?: string) => (medium ? withUtm(`${osUrl()}/login`, medium) : `${osUrl()}/login`),
  bookDemo: (medium = "website", campaign?: string) => withUtm(`${osUrl()}/book-demo/${encodeURIComponent(osOrg())}`, medium, campaign),
  verify: (code?: string) => `${osUrl()}/verify${code ? `/${encodeURIComponent(code)}` : ""}`,
  events: () => `${osUrl()}/events/${encodeURIComponent(osOrg())}`,
  event: (slug: string) => `${osUrl()}/events/${encodeURIComponent(osOrg())}/${encodeURIComponent(slug)}`,
  showcase: () => `${osUrl()}/showcase/${encodeURIComponent(osOrg())}`,
};

/** Only the characters the OS accepts in source/campaign fields. */
const tag = (s: string | undefined | null) => (s ?? "").replace(/[^\w .:/@-]/g, "").slice(0, 80) || null;

export class OsUnavailable extends Error {}

/** What a visitor sees when the OS can't be reached: a way to reach a person, never a dead end. */
export const osUnavailableReply = () => "We couldn't send this just now. Please try again in a minute, or WhatsApp us on +91 94915 84580 or email info@robokalam.com.";

/** Where an enquiry came from: the page it was sent on, and the campaign on that page's address. */
export function osSourceFrom(req: Request, kind: string) {
  let page = "", campaign: string | null = null;
  try {
    const u = new URL(req.headers.get("referer") ?? "");
    page = u.pathname;
    campaign = u.searchParams.get("utm_campaign") || u.searchParams.get("utm_source");
  } catch {}
  return { source: tag(`website:${kind}${page ? ` ${page}` : ""}`) ?? `website:${kind}`, campaign: tag(campaign) };
}

async function call(path: string, init: { method: "GET" | "POST"; body?: unknown; key?: boolean; clientIp?: string | null }) {
  const headers: Record<string, string> = { accept: "application/json" };
  if (init.body !== undefined) headers["content-type"] = "application/json";
  if (init.key) headers.authorization = `Bearer ${process.env.OS_API_KEY}`;
  // We are a proxy for the visitor: pass their address so the OS's per-visitor limits apply to them, not to us.
  if (init.clientIp && init.clientIp !== "unknown") headers["x-forwarded-for"] = init.clientIp;
  let r: Response;
  try {
    r = await fetch(`${osUrl()}${path}`, { method: init.method, headers, body: init.body === undefined ? undefined : JSON.stringify(init.body), signal: AbortSignal.timeout(9000), cache: "no-store" });
  } catch (e) {
    throw new OsUnavailable((e as Error).message);
  }
  const j = (await r.json().catch(() => null)) as { ok?: boolean; data?: unknown; error?: { message?: string; fields?: Record<string, string> } | string } | null;
  return { status: r.status, ok: r.ok && j?.ok !== false, data: j?.data, error: j?.error };
}

// ------------------------------------------------------------------ enquiries

const GRADE_BY_AGE: Record<string, number | null> = { "6-8": 2, "9-11": 5, "12-14": 8, "15-17": 11, "18+": null };

/** A parent's enquiry becomes an OS lead with a counsellor (round-robin) and the day 1/3/7 follow-ups. */
export async function osParentEnquiry(e: { parentName: string; phone: string; email?: string | null; childAgeBand?: string; interest?: string; message?: string; source: string; campaign?: string | null }, clientIp?: string | null) {
  const mobile = e.phone.replace(/^\+91/, "");
  const body = {
    // The website does not ask for the child's name; one placeholder per parent keeps repeat enquiries on one record.
    child_name: `Child of ${e.parentName}`.slice(0, 80),
    parent_name: e.parentName,
    mobile,
    email: e.email || null,
    grade: e.childAgeBand ? GRADE_BY_AGE[e.childAgeBand] ?? null : null,
    interest: e.interest ? e.interest.slice(0, 60) : null,
    message: e.message ? e.message.slice(0, 500) : null,
    source: tag(e.source),
    campaign: tag(e.campaign),
  };
  const r = await call(`/api/public/demo/${encodeURIComponent(osOrg())}/enquire`, { method: "POST", body, clientIp });
  if (r.status >= 500) throw new OsUnavailable(`enquire ${r.status}`);
  return r;
}

/**
 * Schools, Kalamites, the contact form and the newsletter: a labelled OS contact (when there is a
 * phone) and a `website_enquiry` custom event that an OS workflow can turn into a task or an alert.
 * Needs OS_API_KEY.
 */
export async function osWebsiteEnquiry(e: { kind: "school" | "kalamite" | "contact" | "newsletter"; name?: string; phone?: string | null; email?: string | null; city?: string | null; data: Record<string, string | number | boolean | undefined | null> }) {
  if (!osHasKey()) throw new OsUnavailable("OS_API_KEY is not set");
  if (e.phone) {
    const c = await call("/api/v1/contacts", { method: "POST", key: true, body: { phone: e.phone, name: e.name ?? null, email: e.email ?? null, city: e.city ?? null, labels: ["website", e.kind] } });
    if (c.status >= 500 || c.status === 401 || c.status === 403) throw new OsUnavailable(`contacts ${c.status}`);
  }
  const data: Record<string, string | number | boolean> = { kind: e.kind };
  for (const [k, v] of Object.entries({ name: e.name, email: e.email, city: e.city, ...e.data })) {
    if (v === undefined || v === null || v === "") continue;
    data[k] = typeof v === "string" ? v.slice(0, 500) : v;
  }
  const ev = await call("/api/v1/events", { method: "POST", key: true, body: { name: "website_enquiry", phone: e.phone ?? null, data } });
  if (!ev.ok) throw new OsUnavailable(`events ${ev.status}`);
  return ev;
}

// ------------------------------------------------------------------ public listings

export type OsSlot = { id: string; title: string; starts_at: string; ends_at: string; location: string | null; online: boolean; price: number; grade_min: number | null; grade_max: number | null; kind: string; seats_left: number };
export type OsEvent = { slug: string; title: string; starts_at?: string; summary?: string; [k: string]: unknown };

async function getPublic<T>(path: string, revalidate: number): Promise<T | null> {
  try {
    const r = await fetch(`${osUrl()}${path}`, { headers: { accept: "application/json" }, signal: AbortSignal.timeout(6000), next: { revalidate } });
    if (!r.ok) return null;
    const j = (await r.json()) as { ok?: boolean; data?: T };
    return j.ok === false ? null : j.data ?? null;
  } catch {
    return null;
  }
}

/** Upcoming demo workshops with seats and price, as the OS booking page shows them. */
export async function osDemoSlots(): Promise<{ slots: OsSlot[]; whatsapp: string | null; payments: boolean } | null> {
  const d = await getPublic<{ slots?: OsSlot[]; whatsapp_phone?: string | null; payments?: boolean }>(`/api/public/demo/${encodeURIComponent(osOrg())}/slots`, 120);
  if (!d) return null;
  return { slots: (d.slots ?? []).filter((s) => s.seats_left > 0).slice(0, 12), whatsapp: d.whatsapp_phone ?? null, payments: !!d.payments };
}

export async function osEvents(): Promise<OsEvent[] | null> {
  const d = await getPublic<{ events?: OsEvent[] }>(`/api/public/events/${encodeURIComponent(osOrg())}`, 300);
  return d ? d.events ?? [] : null;
}
