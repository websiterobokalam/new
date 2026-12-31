/** The Ops console menu: plain data, safe to use in the browser. */
/** What a count next to a menu item means: something is waiting for a person. */
export type OpsCounts = Partial<Record<OpsKey, number>>;
export type OpsKey = "home" | "schools" | "tickets" | "fellows" | "gigs" | "ambassadors" | "payouts" | "courses" | "quality" | "marketplace" | "cases" | "certificates" | "enquiries" | "events" | "email" | "accounts" | "launch";

export type OpsItem = { key: OpsKey; href: string; label: string; hint: string; icon: string };
export type OpsSection = { id: string; title: string; items: OpsItem[] };

/** The Ops console, grouped by the job being done. */
export const OPS_SECTIONS: OpsSection[] = [
  { id: "today", title: "Today", items: [
    { key: "home", href: "/app/ops", label: "Overview", hint: "What needs attention, plus refunds and sessions", icon: "gauge" },
  ] },
  { id: "schools", title: "Schools", items: [
    { key: "schools", href: "/app/ops/schools", label: "Schools", hint: "Schools, labs and their staff", icon: "school" },
    { key: "tickets", href: "/app/ops/tickets", label: "Hardware tickets", hint: "Kit problems reported by schools", icon: "wrench" },
  ] },
  { id: "kalamites", title: "Kalamites", items: [
    { key: "fellows", href: "/app/ops/fellows", label: "Kalamites", hint: "Applications and vetting steps", icon: "users" },
    { key: "gigs", href: "/app/ops/gigs", label: "Gigs", hint: "Teaching work to assign", icon: "briefcase" },
    { key: "ambassadors", href: "/app/ops/ambassadors", label: "Campus Ambassadors", hint: "Ambassador applications and info sessions", icon: "megaphone" },
    { key: "payouts", href: "/app/ops/payouts", label: "Payouts", hint: "Earnings to pay out", icon: "wallet" },
  ] },
  { id: "quality", title: "Quality and safety", items: [
    { key: "courses", href: "/app/ops/courses", label: "Course reviews", hint: "Kalamite courses waiting for review", icon: "book" },
    { key: "quality", href: "/app/ops/quality", label: "Quality flags", hint: "Teaching signals a person should check", icon: "flag" },
    { key: "cases", href: "/app/ops/cases", label: "Disputes and cases", hint: "Open disputes and removal notices", icon: "scale" },
    { key: "marketplace", href: "/app/ops/marketplace", label: "Marketplace", hint: "Open or close the Kalamite marketplace", icon: "store" },
  ] },
  { id: "outreach", title: "Outreach", items: [
    { key: "enquiries", href: "/app/ops/enquiries", label: "Enquiries and newsletter", hint: "Messages from the website", icon: "inbox" },
    { key: "events", href: "/app/ops/events", label: "Events", hint: "Events and registrations", icon: "calendar" },
    { key: "certificates", href: "/app/ops/certificates", label: "Certificates", hint: "Issue and revoke certificates", icon: "award" },
    { key: "email", href: "/app/ops/email", label: "Email", hint: "Email sent by the site, and anything stuck", icon: "mail" },
  ] },
  { id: "settings", title: "Settings", items: [
    { key: "accounts", href: "/app/ops/accounts", label: "Accounts and logins", hint: "Who can sign in, and their roles", icon: "key" },
    { key: "launch", href: "/app/ops/launch", label: "Launch readiness", hint: "Checks before and after going live", icon: "rocket" },
  ] },
];

export const opsItemFor = (path: string) =>
  OPS_SECTIONS.flatMap((s) => s.items.map((i) => ({ ...i, section: s.title })))
    .filter((i) => path === i.href || (i.href !== "/app/ops" && path.startsWith(i.href + "/")))[0];
