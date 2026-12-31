// Plain JavaScript on purpose: Next.js loads it directly, with no SWC compile
// step and no temporary "<hash>.next.config.ts" file written beside it.
import { readFileSync } from "node:fs";
import { buildCsp, resolveHotjarId } from "./csp.mjs";

const { redirects: legacyRedirects } = JSON.parse(readFileSync(new URL("./src/content/redirects.json", import.meta.url), "utf8"));

const dev = process.env.NODE_ENV !== "production";
// Hotjar's Site ID, resolved once and handed to the page code, so the banner, the
// privacy notice and the security policy always agree on whether Hotjar is on.
const HOTJAR_ID = resolveHotjarId(process.env.NEXT_PUBLIC_HOTJAR_ID) ?? "";
const csp = buildCsp({ dev, hotjar: Boolean(HOTJAR_ID) });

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

// Points AI agents from the home page to its Markdown version and the site summary.
const agentLinks = [
  '</index.md>; rel="alternate"; type="text/markdown"',
  '</llms.txt>; rel="describedby"; type="text/plain"',
].join(", ");

/** @type {import("next").NextConfig} */
const config = {
  env: { NEXT_PUBLIC_HOTJAR_ID: HOTJAR_ID },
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
      { source: "/", headers: [{ key: "Link", value: agentLinks }] },
      ...["/api/:path*", "/app", "/app/:path*", "/login", "/login/:path*", "/internal/:path*"].map((source) => ({ source, headers: noindex })),
    ];
  },
  async rewrites() {
    return {
      // The home page as Markdown, for requests that ask for it.
      beforeFiles: [{ source: "/", has: [{ type: "header", key: "accept", value: ".*text/markdown.*" }], destination: "/index.md" }],
    };
  },
};

export default config;
