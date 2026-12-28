import { cityList } from "@/content/cities";
import { CONTACT } from "@/content/company";
import { doors, faqs, programmes } from "@/content/site";
import { SITE } from "@/lib/site";

/**
 * The home page as Markdown. next.config.mjs also serves it at "/" when a
 * request asks for text/markdown, which costs an AI agent far fewer tokens.
 */
export const dynamic = "force-static";

export function GET() {
  const u = (p: string) => `${SITE.url}${p}`;
  const lines = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.positioning}`,
    "",
    `${SITE.legalName}. ${SITE.tagline}. Head office at ${CONTACT.offices[0].line}.`,
    "",
    "## Who it is for",
    "",
    ...doors.map((d) => `- **${d.name}** (${d.who}): ${d.line}. [${d.cta}](${u(d.href)})`),
    "",
    "## Programmes",
    "",
    ...programmes.map((p) => `- [${p.name}](${u(`/programs/${p.slug}`)})${p.age ? ` (age ${p.age}+)` : ""}: ${p.outcome}`),
    "",
    "## Locations",
    "",
    ...cityList.map((c) => `- [${c.name}](${u(`/locations/${c.id}`)}): ${c.description}`),
    "",
    "## Questions",
    "",
    ...faqs.flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
    "## Contact",
    "",
    `- Email: [${CONTACT.email}](mailto:${CONTACT.email})`,
    ...CONTACT.phones.map((p) => `- Phone: [${p.label}](tel:${p.tel})`),
    `- Hours: ${CONTACT.hours}`,
    `- [Contact page](${u("/contact")}), [About](${u("/about")}), [Terms](${u("/terms")}), [Privacy](${u("/privacy")})`,
    "",
    `All pages: [llms.txt](${u("/llms.txt")})`,
    "",
  ];
  return new Response(lines.join("\n"), {
    // Never cached: this also answers at "/", and a cache that ignores Vary would show Markdown to visitors.
    headers: { "content-type": "text/markdown; charset=utf-8", "cache-control": "private, no-store", vary: "Accept", link: `<${u("/")}>; rel="canonical"` },
  });
}
