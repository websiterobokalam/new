// Plain JavaScript on purpose: Next.js loads it directly, with no SWC compile
// step and no temporary "<hash>.next.config.ts" file written beside it.
import { readFileSync } from "node:fs";

const { redirects: legacyRedirects } = JSON.parse(readFileSync(new URL("./src/content/redirects.json", import.meta.url), "utf8"));

/**
 * Content-Security-Policy: the browser may load scripts, send data and show
 * frames only from this site, Razorpay checkout (paying is the visitor's own
 * action) and Google Analytics, which itself loads only after the visitor taps
 * "Allow" (see src/components/Analytics.tsx). Anything else, such as Hotjar,
 * the Meta pixel or any tracker added later through hosting or a plugin, is
 * blocked by the browser. Privacy promise: no tracking without consent (DPDP Act).
 */
const dev = process.env.NODE_ENV !== "production";
const GA = ["https://www.googletagmanager.com", "https://*.google-analytics.com", "https://*.analytics.google.com"];
const RZP = ["https://checkout.razorpay.com", "https://api.razorpay.com", "https://*.razorpay.com"];
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'${dev ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com https://checkout.razorpay.com`,
  `connect-src 'self' ${GA.join(" ")} ${RZP.join(" ")}${dev ? " ws: wss:" : ""}`,
  `img-src 'self' data: blob: ${GA.join(" ")} ${RZP.join(" ")}`,
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self' data:",
  "media-src 'self' blob:",
  "worker-src 'self' blob:",
  `frame-src ${RZP.join(" ")}`,
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'self'",
  `form-action 'self' https://api.razorpay.com`,
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=(), browsing-topics=(), payment=(self \"https://checkout.razorpay.com\" \"https://api.razorpay.com\")" },
  // HTTPS only for a year. Not includeSubDomains: some robokalam.com subdomains run elsewhere.
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  // Razorpay's payment window still talks back to the page.
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
  { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
];

/** @type {import("next").NextConfig} */
const config = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      ...legacyRedirects.map((r) => ({ source: r.from, destination: r.to, statusCode: 301 })),
      // Kalam Fellows are now Kalamites. Old links keep working.
      { source: "/fellows", destination: "/kalamites", statusCode: 301 },
      { source: "/stories", destination: "/blog", statusCode: 301 },
      { source: "/blogs.html", destination: "/blog", statusCode: 301 },
      { source: "/hyderabad", destination: "/locations/hyderabad", statusCode: 301 },
      { source: "/warangal", destination: "/locations/warangal", statusCode: 301 },
      { source: "/fellows/:path*", destination: "/kalamites/:path*", statusCode: 301 },
      { source: "/fellow-terms", destination: "/kalamite-terms", statusCode: 301 },
    ];
  },
  async headers() {
    // Private areas stay out of search results (see src/app/robots.ts).
    const noindex = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];
    return [
      { source: "/:path*", headers: securityHeaders },
      ...["/api/:path*", "/app", "/app/:path*", "/login", "/login/:path*", "/internal/:path*"].map((source) => ({ source, headers: noindex })),
    ];
  },
};

export default config;
