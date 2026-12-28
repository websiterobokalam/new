import type { Metadata } from "next";
import Link from "next/link";
import { currentAccount } from "@/lib/auth/session";
import { dict, getLocale } from "@/i18n";
import { ReportButton } from "@/components/app/ReportButton";
import { LangSwitch, LogoutButton } from "@/components/app/LangSwitch";
import { FlashHost } from "@/components/app/Flash";
import { ConsoleCrumb, ConsoleMobileBar, ConsoleSidebar } from "@/components/app/ConsoleNav";
import { GuidedTour, TourButton } from "@/components/app/GuidedTour";
import { opsCounts } from "@/lib/ops/nav";
import { redirect } from "next/navigation";
import { osEnabled, osLinks, sitePortals, PORTAL_ROLES } from "@/lib/os";

export const dynamic = "force-dynamic";

const SCHOOL_NAV = [["/app/school", "School home"], ["/app/school/timetable", "Timetable"], ["/app/school/tickets", "Hardware tickets"], ["/app/school/fellows", "Kalamites"], ["/app/school/staff", "Staff"], ["/app/email", "Email"]];
const TRAINER_NAV = [["/app/trainer", "My week"], ["/app/school/tickets", "Kit issues"], ["/app/school/fellows", "Kalamite mentoring"], ["/app/email", "Email"]];
export const metadata: Metadata = { title: { default: "Family home", template: "%s | Robokalam" }, robots: { index: false, follow: false } };

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  // In OS mode, families live on Robokalam OS; the website keeps only the school, Kalamite and staff portals.
  if (osEnabled() && !sitePortals()) redirect("/login");
  const a = await currentAccount().catch(() => null);
  if (osEnabled() && a && !(PORTAL_ROLES as readonly string[]).includes(a.role)) redirect(osLinks.login("app"));
  const locale = await getLocale(a?.language);
  const t = dict(locale);
  // Behind the Kalamites door: Ops and Kalamites get a console with pages grouped by job, a one-line note
  // on each, and a skippable first-visit tour. Same pages, same links; only the presentation differs.
  if (a?.role === "ops" || a?.role === "fellow") {
    const kind = a.role === "ops" ? "ops" : "kalamite";
    const counts = kind === "ops" ? await opsCounts() : {};
    const footer = <div className="grid gap-2"><div className="flex items-center justify-between gap-3"><LangSwitch current={locale} label={t.language} /><LogoutButton label={t.logout} /></div><TourButton /></div>;
    const who = kind === "kalamite" ? { name: a.displayName ?? "Kalamite", detail: a.displayName ? `Signed in as ${a.displayName}` : "Kalamite portal" } : undefined;
    return (
      <div className="k-shell min-h-[70vh] pb-24" data-kalamites={kind} data-app-shell data-ops-console={kind === "ops" || undefined}>
        <ConsoleMobileBar kind={kind} counts={counts} footer={footer} />
        <div className="wrap relative lg:grid lg:grid-cols-[15.5rem_minmax(0,1fr)] lg:gap-8 lg:pt-6">
          <ConsoleSidebar kind={kind} counts={counts} footer={footer} who={who} />
          <div className="min-w-0 lg:[&_.wrap]:max-w-none lg:[&_.wrap]:px-0" lang={locale === "en" ? undefined : locale}>
            <ConsoleCrumb kind={kind} />
            {children}
          </div>
        </div>
        <ReportButton t={t} />
        <FlashHost />
        <GuidedTour kind={kind} auto={process.env.APP_TOUR_AUTO !== "off"} />
      </div>
    );
  }
  return (
    <div className="min-h-[70vh] bg-bg pb-24" data-app-shell>
      {a && (
        <nav aria-label={a.role === "school_admin" || a.role === "trainer" ? "School portal" : "Family app"} className="border-b border-line bg-surface">
          <div className="wrap flex flex-wrap items-center gap-x-5 gap-y-2 py-3 text-sm font-semibold">
            {(a.role === "school_admin" ? SCHOOL_NAV : a.role === "trainer" ? TRAINER_NAV : a.role === "safeguarding" ? [["/app/safeguarding", "Safeguarding queue"]] : [["/app", t.app_home], ["/app/consent", t.consent_centre], ["/app/orders", t.orders], ["/app/messages", "Messages"], ["/app/email", "Email"], ["/courses", t.browse_courses]]).map(([href, label]) => (
              <Link key={href} href={href} className="text-heading hover:underline">{label}</Link>
            ))}
            <span className="ml-auto flex items-center gap-4">
              <LangSwitch current={locale} label={t.language} />
              <LogoutButton label={t.logout} />
            </span>
          </div>
        </nav>
      )}
      <div lang={locale === "en" ? undefined : locale}>{children}</div>
      <ReportButton t={t} />
      <FlashHost />
    </div>
  );
}
