import { z } from "zod";
import { audiences } from "@/content/audiences";
import { sortedPosts } from "@/content/blog";
import { cityList } from "@/content/cities";
import { CONTACT } from "@/content/company";
import { pages } from "@/content/pages";
import { faqs, programmes } from "@/content/site";
import { SITE } from "@/lib/site";

/**
 * Read-only tools for AI agents. One definition serves both the public MCP
 * endpoint (/mcp) and the WebMCP tools registered in the browser. They answer
 * from published site content only: no accounts, no database, no writes.
 */

export const MCP_SERVER = {
  name: "robokalam",
  title: "Robokalam",
  version: "1.0.0",
  description: "Read-only information about Robokalam: programmes for children, school labs, educator roles, locations and contact details.",
} as const;

export type ToolInfo = { name: string; description: string; inputSchema: object };

type Entry = { title: string; path: string; summary: string; text: string };

const url = (p: string) => `${SITE.url}${p}`;

function entries(): Entry[] {
  return [
    ...programmes.map((p) => ({ title: p.name, path: `/programs/${p.slug}`, summary: p.outcome, text: [p.intro, ...p.courses.flatMap((c) => [c.name, c.body])].join(" ") })),
    ...Object.entries(pages).filter(([, p]) => p.index).map(([slug, p]) => ({ title: p.title, path: `/${slug}`, summary: p.description ?? p.lede, text: `${slug} ${p.eyebrow} ${p.lede}` })),
    ...audiences.map((a) => ({ title: a.title, path: `/work-with-us/${a.slug}`, summary: a.description, text: `${a.label} ${a.lede} ${a.gets.join(" ")}` })),
    ...cityList.map((c) => ({ title: c.title, path: `/locations/${c.id}`, summary: c.description, text: `${c.name} ${c.areas.join(" ")} ${c.learners} ${c.schools} ${c.colleges}` })),
    ...sortedPosts().map((p) => ({ title: p.title, path: `/blog/${p.slug}`, summary: p.description, text: `${p.tag} ${p.keywords.join(" ")}` })),
    ...faqs.map((f) => ({ title: f.q, path: "/faq", summary: f.a, text: "" })),
  ];
}

const words = (s: string) => s.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];

/** Whole-word matches; a match in the title counts three times. */
export function searchSite(query: string, limit = 5) {
  const terms = [...new Set(words(query))].filter((w) => w.length > 1);
  return entries()
    .map((e) => {
      const title = new Set(words(e.title)), rest = new Set(words(`${e.summary} ${e.text}`));
      return { e, score: terms.reduce((n, t) => n + (title.has(t) ? 3 : 0) + (rest.has(t) ? 1 : 0), 0) };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ e }) => ({ title: e.title, url: url(e.path), summary: e.summary }));
}

const define = <S extends z.ZodObject>(t: { name: string; description: string; input: S; run: (i: z.output<S>) => object }) => ({
  name: t.name,
  description: t.description,
  input: t.input as z.ZodObject,
  run: (args: unknown): object => t.run(t.input.parse(args ?? {})),
});

const tools = [
  define({
    name: "search_site",
    description: "Search Robokalam's public pages, programmes, blog posts and FAQs. Returns titles, links and summaries.",
    input: z.object({
      query: z.string().trim().min(2).max(200).describe("What to look for, for example 'robotics classes in Warangal'"),
      limit: z.number().int().min(1).max(10).default(5).describe("Maximum number of results"),
    }),
    run: ({ query, limit }) => ({ results: searchSite(query, limit) }),
  }),
  define({
    name: "list_programmes",
    description: "List Robokalam's learning programmes for children and teens, with starting ages, what learners build, and links.",
    input: z.object({ age: z.number().int().min(3).max(99).optional().describe("Only programmes open to a learner of this age") }),
    run: ({ age }) => ({
      programmes: programmes
        .filter((p) => age === undefined || p.age === null || p.age <= age)
        .map((p) => ({ name: p.name, startingAge: p.age, outcome: p.outcome, courses: p.courses.map((c) => c.name), url: url(`/programs/${p.slug}`) })),
    }),
  }),
  define({
    name: "get_contact_details",
    description: "Get Robokalam's email address, phone numbers, opening hours, offices and contact page.",
    input: z.object({}),
    run: () => ({
      name: SITE.legalName,
      email: CONTACT.email,
      phones: CONTACT.phones.map((p) => p.tel),
      hours: CONTACT.hours,
      offices: CONTACT.offices.map((o) => o.line),
      contactPage: url("/contact"),
    }),
  }),
];

export const toolList: ToolInfo[] = tools.map((t) => ({
  name: t.name,
  description: t.description,
  inputSchema: z.toJSONSchema(t.input, { io: "input" }),
}));

/** Null when there is no such tool. Bad arguments come back as a tool error the agent can read and correct. */
export function callTool(name: string, args: unknown) {
  const tool = tools.find((t) => t.name === name);
  if (!tool) return null;
  try {
    const data = tool.run(args);
    return { content: [{ type: "text", text: JSON.stringify(data) }], structuredContent: data };
  } catch (e) {
    if (!(e instanceof z.ZodError)) throw e;
    return { content: [{ type: "text", text: `Invalid arguments: ${z.prettifyError(e)}` }], isError: true };
  }
}
