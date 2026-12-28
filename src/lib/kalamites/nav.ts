/** Menus for the signed-in consoles (Ops, Kalamites, schools): plain data, safe to use in the browser. */
import { OPS_SECTIONS } from "@/lib/ops/sections";

export type NavItem = { key: string; href: string; label: string; hint: string; icon: string };
export type NavSection = { id: string; title: string; items: NavItem[] };
export type ConsoleKind = "ops" | "kalamite" | "school" | "trainer";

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

/** The School portal for school admins: the same six pages as before, grouped by job. */
export const SCHOOL_SECTIONS: NavSection[] = [
  { id: "today", title: "Today", items: [
    { key: "home", href: "/app/school", label: "School home", hint: "How your labs are doing and what needs you", icon: "home" },
  ] },
  { id: "classes", title: "Classes", items: [
    { key: "timetable", href: "/app/school/timetable", label: "Timetable", hint: "Weekly lab classes and who teaches them", icon: "calendar" },
    { key: "fellows", href: "/app/school/fellows", label: "Kalamites", hint: "Book a vetted college student to run a session", icon: "sparkles" },
  ] },
  { id: "labs", title: "Labs", items: [
    { key: "tickets", href: "/app/school/tickets", label: "Hardware tickets", hint: "Report broken or missing kit and track the fix", icon: "wrench" },
  ] },
  { id: "people", title: "People", items: [
    { key: "staff", href: "/app/school/staff", label: "Staff", hint: "Who can sign in for your school", icon: "users" },
    { key: "email", href: "/app/email", label: "Email", hint: "Your email address and what we send", icon: "mail" },
  ] },
];

/** The School portal for trainers: their week, kit problems and Kalamite mentoring. */
export const TRAINER_SECTIONS: NavSection[] = [
  { id: "week", title: "This week", items: [
    { key: "home", href: "/app/trainer", label: "My week", hint: "Your classes this week and attendance to take", icon: "calendar" },
  ] },
  { id: "labs", title: "Labs", items: [
    { key: "tickets", href: "/app/school/tickets", label: "Kit issues", hint: "Report broken or missing kit", icon: "wrench" },
  ] },
  { id: "mentor", title: "Mentoring", items: [
    { key: "fellows", href: "/app/school/fellows", label: "Kalamite mentoring", hint: "Watch Kalamites teach and score the session", icon: "users" },
  ] },
  { id: "help", title: "Inbox", items: [
    { key: "email", href: "/app/email", label: "Email", hint: "Your email address and what we send", icon: "mail" },
  ] },
];

type Console = { title: string; navLabel: string; menuLabel: string; findLabel: string; home: string; homeLabel: string; logo: string; sections: NavSection[]; extra: NavItem[]; extraSection: string };

export const CONSOLES: Record<ConsoleKind, Console> = {
  ops: { title: "Ops console", navLabel: "Ops console", menuLabel: "Ops menu", findLabel: "Find an Ops page", home: "/app/ops", homeLabel: "Ops", logo: "gauge", sections: OPS_SECTIONS, extra: [], extraSection: "" },
  kalamite: { title: "Kalamites", navLabel: "Kalamite portal", menuLabel: "Menu", findLabel: "Find a page", home: "/app/fellow", homeLabel: "Kalamites", logo: "sparkles", sections: KALAMITE_SECTIONS, extra: KALAMITE_EXTRA, extraSection: "Your path to teaching" },
  school: { title: "School portal", navLabel: "School portal", menuLabel: "Menu", findLabel: "Find a page", home: "/app/school", homeLabel: "School", logo: "school", sections: SCHOOL_SECTIONS, extra: [], extraSection: "" },
  trainer: { title: "School portal", navLabel: "School portal", menuLabel: "Menu", findLabel: "Find a page", home: "/app/trainer", homeLabel: "My week", logo: "school", sections: TRAINER_SECTIONS,
    extra: [{ key: "home", href: "/app/trainer/sessions", label: "Class", hint: "", icon: "calendar" }], extraSection: "My week" },
};

/** The menu item for a path, with its section; pages under Home show as "Your path". */
export function navItemFor(kind: ConsoleKind, path: string) {
  const c = CONSOLES[kind];
  const all = c.sections.flatMap((s) => s.items.map((i) => ({ ...i, section: s.title, extra: false })));
  const hit = all.filter((i) => path === i.href || (i.href !== c.home && path.startsWith(i.href + "/")))[0];
  if (hit) return hit;
  const x = c.extra.find((i) => path === i.href || path.startsWith(i.href + "/"));
  return x ? { ...x, section: c.extraSection, extra: true } : undefined;
}
