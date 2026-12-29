import { NextResponse, type NextRequest } from "next/server";

/**
 * Cross-site request guard for the API. A page on another site, including any
 * other robokalam.com subdomain, cannot make a signed-in visitor's browser
 * submit, change or delete anything here. Browsers say where a request comes
 * from (Sec-Fetch-Site, Origin); only our own pages may send changes.
 * Server-to-server calls (Razorpay webhooks, cron) send neither header and
 * are checked by their own signatures and secrets.
 */
const SAFE = new Set(["GET", "HEAD", "OPTIONS"]);

const host = (v: string | null | undefined) => {
  try { return v ? new URL(v.includes("://") ? v : `https://${v}`).host.toLowerCase() : null; } catch { return null; }
};

export function proxy(req: NextRequest) {
  if (SAFE.has(req.method) || req.nextUrl.pathname.startsWith("/api/webhooks/")) return NextResponse.next();
  const site = req.headers.get("sec-fetch-site");
  const blocked = () => NextResponse.json({ ok: false, error: "Requests from other sites are not allowed." }, { status: 403 });
  if (site) return site === "same-origin" || site === "none" ? NextResponse.next() : blocked();
  const origin = req.headers.get("origin");
  if (!origin) return NextResponse.next();
  const ours = new Set([host(req.headers.get("host")), host(req.headers.get("x-forwarded-host")), host(process.env.NEXT_PUBLIC_SITE_URL), req.nextUrl.host.toLowerCase()]);
  return ours.has(host(origin)) ? NextResponse.next() : blocked();
}

export const config = { matcher: "/api/:path*" };
