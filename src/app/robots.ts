import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

/**
 * Crawlers may read every page. Private areas (/app, /login, /internal, /api)
 * stay out of Google with "noindex" (page meta tags and an X-Robots-Tag header,
 * see next.config.mjs), not with Disallow: Google cannot see a noindex on a
 * page robots.txt blocks, and then lists it anyway ("Indexed, though blocked
 * by robots.txt"). Signed-in pages need a login, so crawlers see only the
 * sign-in page.
 */

/** How AI services may use the content (contentsignals.org): fine for search, not for training models. */
const CONTENT_SIGNAL = "search=yes, ai-train=no";

export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/", other: { "Content-Signal": CONTENT_SIGNAL } }], sitemap: `${SITE.url}/sitemap.xml` };
}
