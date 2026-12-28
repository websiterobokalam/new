// Plain JavaScript on purpose: Next.js loads it directly, with no SWC compile
// step and no temporary "<hash>.next.config.ts" file written beside it.
import { readFileSync } from "node:fs";

const { redirects: legacyRedirects } = JSON.parse(readFileSync(new URL("./src/content/redirects.json", import.meta.url), "utf8"));

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
];

// Points AI agents from the home page to its Markdown version and the site summary.
const agentLinks = [
  '</index.md>; rel="alternate"; type="text/markdown"',
  '</llms.txt>; rel="describedby"; type="text/plain"',
].join(", ");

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
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/", headers: [{ key: "Link", value: agentLinks }] },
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
