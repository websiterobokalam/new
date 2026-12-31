/**
 * Content-Security-Policy: the browser may load scripts, send data and show
 * frames only from this site, Razorpay checkout (paying is the visitor's own
 * action), Google Analytics and, when a Hotjar Site ID is set, Hotjar. Both
 * load only after the visitor taps "Allow" (src/components/Analytics.tsx).
 * Anything else, such as the Meta pixel or any tracker added later through
 * hosting or a plugin, is blocked by the browser. Without a Hotjar ID, Hotjar
 * is blocked too. Privacy promise: no tracking without consent (DPDP Act).
 */
/** Robokalam's Hotjar Site ID (public: it is in every page's tracking code). NEXT_PUBLIC_HOTJAR_ID overrides it; "off" switches Hotjar off. */
export const HOTJAR_SITE_ID = "1939643";
export const resolveHotjarId = (v) => (v === undefined ? HOTJAR_SITE_ID : hotjarId(v));
export const hotjarId = (v) => (/^\d{5,10}$/.test(String(v ?? "").trim()) ? String(v).trim() : undefined);

export function buildCsp({ dev = false, hotjar = false } = {}) {
  const GA = ["https://www.googletagmanager.com", "https://*.google-analytics.com", "https://*.analytics.google.com"];
  const RZP = ["https://checkout.razorpay.com", "https://api.razorpay.com", "https://*.razorpay.com"];
  // Hotjar's documented hosts: scripts and assets on *.hotjar.com, data to *.hotjar.com / *.hotjar.io (incl. websockets).
  const HJ = hotjar ? ["https://*.hotjar.com"] : [];
  const HJ_CONNECT = hotjar ? ["https://*.hotjar.com", "https://*.hotjar.io", "wss://*.hotjar.com"] : [];
  const list = (...xs) => xs.flat().filter(Boolean).join(" ");
  return [
    "default-src 'self'",
    `script-src ${list("'self' 'unsafe-inline' 'wasm-unsafe-eval'", dev && "'unsafe-eval'", "https://www.googletagmanager.com https://checkout.razorpay.com", HJ)}`,
    `connect-src ${list("'self'", GA, RZP, HJ_CONNECT, dev && "ws: wss:")}`,
    `img-src ${list("'self' data: blob:", GA, RZP, HJ)}`,
    `style-src ${list("'self' 'unsafe-inline'", HJ)}`,
    `font-src ${list("'self' data:", HJ)}`,
    "media-src 'self' blob:",
    "worker-src 'self' blob:",
    `frame-src ${list(RZP, HJ)}`,
    "object-src 'none'",
    "base-uri 'self'",
    "frame-ancestors 'self'",
    "form-action 'self' https://api.razorpay.com",
  ].join("; ");
}
