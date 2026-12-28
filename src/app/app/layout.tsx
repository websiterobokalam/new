import type { Metadata } from "next";
import Link from "next/link";
import { currentAccount } from "@/lib/auth/session";
import { dict, getLocale } from "@/i18n";
import { ReportButton } from "@/components/app/ReportButton";
import { LangSwitch, LogoutButton } from "@/components/app/LangSwitch";
import { FlashHost } from "@/components/app/Flash";
import { OpsCrumb, OpsMobileBar, OpsSidebar } from "@/components/app/OpsNav";
import { opsCounts } from "@/lib/ops/nav";
import { redirect } from "next/navigation";
import { osEnabled, osLinks, sitePortals, PORTAL_ROLES } from "@/lib/os";

export const dynamic = "force-dynamic";

const FELLOW_NAV = [["/app/fellow", "Home"], ["/app/fellow/gigs", "Gig board"], ["/app/fellow/earnings", "Earnings"], ["/app/fellow/growth", "Growth"], ["/app/fellow/courses", "My course"], ["/app/fellow/ambassador", "Ambassador"], ["/app/messages", "Messages"], ["/app/fellow/support", "Support"], ["/app/email", "Email"]];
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
  // Ops gets a console: pages grouped by job, with what's waiting, instead of one long row of links.
  if (a?.role === "ops") {
    const counts = await opsCounts();
    const footer = <div className="flex items-center justify-between gap-3"><LangSwitch current={locale} label={t.language} /><LogoutButton label={t.logout} /></div>;
    return (
      <div className="min-h-[70vh] bg-bg pb-24" data-app-shell data-ops-console>
        <OpsMobileBar counts={counts} footer={footer} />
        <div className="wrap lg:grid lg:grid-cols-[15.5rem_minmax(0,1fr)] lg:gap-8 lg:pt-6">
          <OpsSidebar counts={counts} footer={footer} />
          <div className="min-w-0 lg:[&_.wrap]:max-w-none lg:[&_.wrap]:px-0" lang={locale === "en" ? undefined : locale}>
            <OpsCrumb />
            {children}
          </div>
        </div>
        <ReportButton t={t} />
        <FlashHost />
      </div>
    );
  }
  return (
    <div className="min-h-[70vh] bg-bg pb-24" data-app-shell>
      {a && (
        <nav aria-label={a.role === "school_admin" || a.role === "trainer" ? "School portal" : "Family app"} className="border-b border-line bg-surface">
          <div className="wrap flex flex-wrap items-center gap-x-5 gap-y-2 py-3 text-sm font-semibold">
            {(a.role === "fellow" ? FELLOW_NAV : a.role === "school_admin" ? SCHOOL_NAV : a.role === "trainer" ? TRAINER_NAV : a.role === "safeguarding" ? [["/app/safeguarding", "Safeguarding queue"]] : [["/app", t.app_home], ["/app/consent", t.consent_centre], ["/app/orders", t.orders], ["/app/messages", "Messages"], ["/app/email", "Email"], ["/courses", t.browse_courses]]).map(([href, label]) => (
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
