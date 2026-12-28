/** Menus for the two consoles behind the Kalamites door: plain data, safe to use in the browser. */
import { OPS_SECTIONS } from "@/lib/ops/sections";

export type NavItem = { key: string; href: string; label: string; hint: string; icon: string };
export type NavSection = { id: string; title: string; items: NavItem[] };
export type ConsoleKind = "ops" | "kalamite";

/** The Kalamite portal: the same nine pages as before, grouped by what you're doing. */
export const KALAMITE_SECTIONS: NavSection[] = [
  { id: "today", title: "Today", items: [
    { key: "home", href: "/app/fellow", label: "Home", hint: "Your week, your path to teaching and quick actions", icon: "home" },
  ] },
  { id: "teach", title: "Teach and earn", items: [
    { key: "gigs", href: "/app/fellow/gigs", label: "Gig board", hint: "Teaching work offered to you", icon: "briefcase" },
    { key: "earnings", href: "/app/fellow/earnings", label: "Earnings", hint: "What you've earned and when it's paid", icon: "wallet" },
  ] },
  { id: "grow", title: "Grow", items: [
    { key: "growth", href: "/app/fellow/growth", label: "Growth", hint: "Your tier, ratings and what's next", icon: "trending" },
    { key: "courses", href: "/app/fellow/courses", label: "My course", hint: "Build and run your own course", icon: "book" },
    { key: "ambassador", href: "/app/fellow/ambassador", label: "Ambassador", hint: "Campus Ambassadors: bring classmates who'd teach well", icon: "megaphone" },
  ] },
  { id: "help", title: "Inbox and help", items: [
    { key: "messages", href: "/app/messages", label: "Messages", hint: "Messages with parents and the team", icon: "message" },
    { key: "support", href: "/app/fellow/support", label: "Support", hint: "Help, disputes and your rights", icon: "lifebuoy" },
    { key: "email", href: "/app/email", label: "Email", hint: "Your email address and what we send", icon: "mail" },
  ] },
];

/** Pages reached from Home (your path to teaching) that aren't in the menu themselves. */
const KALAMITE_EXTRA: NavItem[] = [
  { key: "home", href: "/app/fellow/test", label: "Subject test", hint: "", icon: "home" },
  { key: "home", href: "/app/fellow/demo", label: "Demo lesson", hint: "", icon: "home" },
  { key: "home", href: "/app/fellow/checks", label: "Checks", hint: "", icon: "home" },
  { key: "home", href: "/app/fellow/academy", label: "Academy", hint: "", icon: "home" },
  { key: "home", href: "/app/fellow/terms", label: "Kalamite terms", hint: "", icon: "home" },
];

export const CONSOLES: Record<ConsoleKind, { title: string; navLabel: string; menuLabel: string; findLabel: string; home: string; homeLabel: string; sections: NavSection[]; extra: NavItem[] }> = {
  ops: { title: "Ops console", navLabel: "Ops console", menuLabel: "Ops menu", findLabel: "Find an Ops page", home: "/app/ops", homeLabel: "Ops", sections: OPS_SECTIONS, extra: [] },
  kalamite: { title: "Kalamites", navLabel: "Kalamite portal", menuLabel: "Menu", findLabel: "Find a page", home: "/app/fellow", homeLabel: "Kalamites", sections: KALAMITE_SECTIONS, extra: KALAMITE_EXTRA },
};

/** The menu item for a path, with its section; pages under Home show as "Your path". */
export function navItemFor(kind: ConsoleKind, path: string) {
  const c = CONSOLES[kind];
  const all = c.sections.flatMap((s) => s.items.map((i) => ({ ...i, section: s.title, extra: false })));
  const hit = all.filter((i) => path === i.href || (i.href !== c.home && path.startsWith(i.href + "/")))[0];
  if (hit) return hit;
  const x = c.extra.find((i) => path === i.href || path.startsWith(i.href + "/"));
  return x ? { ...x, section: "Your path to teaching", extra: true } : undefined;
}
