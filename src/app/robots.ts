import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

/** How AI services may use the content (contentsignals.org): fine for search, not for training models. */
const CONTENT_SIGNAL = "search=yes, ai-train=no";

export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/internal/", "/login", "/app"], other: { "Content-Signal": CONTENT_SIGNAL } }], sitemap: `${SITE.url}/sitemap.xml` };
}
