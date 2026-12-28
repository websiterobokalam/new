import Link from "next/link";
import { notFound } from "next/navigation";
import { appContext } from "@/lib/app";
import { system } from "@/lib/db";
import { JsonForm } from "@/components/app/JsonForm";
import { Icon } from "@/components/app/Icon";

export const metadata = { title: "Campus Ambassadors" };
const ist = (x: Date) => new Date(x).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });
const STATUS: Record<string, { label: string; accent: string; icon: string }> = {
  applied: { label: "Waiting for review", accent: "k-purple", icon: "clock" },
  active: { label: "Active", accent: "k-green", icon: "checkCircle" },
  paused: { label: "Paused", accent: "k-gold", icon: "pause" },
  declined: { label: "Declined", accent: "k-red", icon: "x" },
  ended: { label: "Ended", accent: "k-red", icon: "x" },
};
const TABS: [string, string][] = [["", "All"], ["applied", "Waiting"], ["active", "Active"], ["paused", "Paused"], ["declined", "Declined"], ["ended", "Ended"]];
const AVATAR = ["k-blue", "k-purple", "k-teal"];

export default async function OpsAmbassadors({ searchParams }: { searchParams: Promise<{ status?: string; q?: string }> }) {
  const { account } = await appContext("/app/ops/ambassadors");
  if (account.role !== "ops") notFound();
  const sp = await searchParams;
  const status = TABS.some(([k]) => k && k === sp.status) ? sp.status! : "";
  const q = (sp.q ?? "").trim().slice(0, 80);
  const d = await system(async (c) => ({
    list: (await c.query(
      `SELECT am.*, f.display_name, f.city, co.name AS college, (SELECT COUNT(*) FROM fellows x WHERE x.referred_by = am.code) AS referred,
              (SELECT COUNT(*) FROM fellows x WHERE x.referred_by = am.code AND x.status = 'live') AS live,
              (SELECT COUNT(*) FROM ambassador_events e WHERE e.fellow_id = am.fellow_id AND e.status = 'held') AS held
       FROM ambassadors am JOIN fellows f ON f.account_id = am.fellow_id JOIN colleges co ON co.id = am.college_id ORDER BY am.status = 'applied' DESC, am.created_at`)).rows,
    events: (await c.query("SELECT e.*, f.display_name FROM ambassador_events e JOIN fellows f ON f.account_id = e.fellow_id WHERE e.status = 'proposed' ORDER BY e.planned_at")).rows,
  }));
  const by = (s: string) => d.list.filter((a) => a.status === s).length;
  const totals = { referred: d.list.reduce((n, a) => n + Number(a.referred), 0), live: d.list.reduce((n, a) => n + Number(a.live), 0) };
  const ql = q.toLowerCase();
  const shown = d.list.filter((a) => (!status || a.status === status) && (!ql || `${a.display_name} ${a.college} ${a.code} ${a.city ?? ""}`.toLowerCase().includes(ql)));
  const href = (s: string) => { const p = new URLSearchParams(); if (s) p.set("status", s); if (q) p.set("q", q); const x = p.toString(); return `/app/ops/ambassadors${x ? `?${x}` : ""}`; };
  const stats = [
    ["Waiting for review", by("applied"), "clock", "k-purple"],
    ["Active ambassadors", by("active"), "megaphone", "k-green"],
    ["Kalamites referred", totals.referred, "users", "k-blue"],
    ["Referred and live", totals.live, "trophy", "k-gold"],
    ["Info sessions to approve", d.events.length, "calendar", "k-orange"],
  ] as const;

  return (
    <section className="py-8 lg:py-6"><div className="wrap grid gap-6 [&>*]:min-w-0">
      <header className="k-hero flex flex-wrap items-start gap-4">
        <span className="k-icon k-gold !h-14 !w-14"><Icon name="megaphone" className="h-7 w-7" /></span>
        <div className="min-w-0 flex-1">
          <p className="eyebrow">Kalamites · recruitment</p>
          <h1 className="display-lg mt-1">Campus Ambassadors</h1>
          <p className="mt-2 max-w-3xl text-muted">Approving an ambassador needs the marketplace open. Pausing or ending is always possible. Ambassadors recruit Kalamites only.</p>
        </div>
      </header>

      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5" aria-label="Recruitment at a glance">
        {stats.map(([k, v, icon, accent], i) => (
          <li key={k} className={`card k-stat ${accent} flex items-center gap-3 p-4`}>
            <span className="k-icon"><Icon name={icon} /></span>
            <span><span className="block text-2xl font-extrabold text-heading">{v}</span><span className="text-xs text-muted">{k}</span></span>
          </li>
        ))}
      </ul>

      <section aria-labelledby="list-h" className="grid gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div><h2 id="list-h" className="text-xl font-bold">Ambassadors and applications</h2><p className="k-hint">Approve new ambassadors, or pause and end active ones. Your note is shown to the Kalamite.</p></div>
          <form role="search" className="relative w-full sm:w-72" action="/app/ops/ambassadors">
            {status && <input type="hidden" name="status" value={status} />}
            <label htmlFor="amb-q" className="sr-only">Search ambassadors by name, college or code</label>
            <span className="pointer-events-none absolute inset-y-0 left-3 grid place-items-center text-muted"><Icon name="search" className="h-4 w-4" /></span>
            <input id="amb-q" name="q" defaultValue={q} type="search" placeholder="Name, college or code" className="k-search !py-2.5" />
          </form>
        </div>
        <nav aria-label="Filter by status" className="k-tabs">
          {TABS.map(([k, label]) => {
            const n = k ? by(k) : d.list.length;
            return <Link key={k || "all"} href={href(k)} className="k-tab" aria-current={status === k ? "page" : undefined}>{label}{n ? <span className="k-count">{n}</span> : null}</Link>;
          })}
        </nav>

        {shown.length > 0 && (
          <ul className="grid gap-4 xl:grid-cols-2">
            {shown.map((a, i) => {
              const s = STATUS[a.status] ?? { label: a.status, accent: "k-blue", icon: "dot" };
              const initials = String(a.display_name).split(/\s+/).map((w: string) => w[0]).slice(0, 2).join("").toUpperCase();
              const rate = Number(a.referred) ? Math.round((Number(a.live) / Number(a.referred)) * 100) : 0;
              return (
                <li key={a.fellow_id} className={`card k-lift ${s.accent} grid gap-4 p-5`} data-ambassador={a.display_name}>
                  <div className="flex items-start gap-3">
                    <span className={`k-avatar h-12 w-12 ${AVATAR[i % AVATAR.length]}`} aria-hidden>{initials}</span>
                    <div className="min-w-0 flex-1">
                      <p className="flex flex-wrap items-center gap-2"><strong className="text-lg text-heading">{a.display_name}</strong><span className={`k-chip ${s.accent}`}><Icon name={s.icon} className="h-3.5 w-3.5" /> {s.label}</span></p>
                      <p className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
                        <span className="inline-flex items-center gap-1"><Icon name="school" className="h-3.5 w-3.5" /> {a.college}</span>
                        {a.city && <span className="inline-flex items-center gap-1"><Icon name="pin" className="h-3.5 w-3.5" /> {a.city}</span>}
                        <span className="inline-flex items-center gap-1"><Icon name="link" className="h-3.5 w-3.5" /> code <code>{a.code}</code></span>
                      </p>
                    </div>
                  </div>
                  <dl className="grid grid-cols-3 gap-2 rounded-2xl border border-line bg-panel/50 p-3 text-center">
                    <div><dt className="text-xs text-muted">Referred</dt><dd className="text-xl font-bold text-heading">{a.referred}</dd></div>
                    <div><dt className="text-xs text-muted">Live</dt><dd className="text-xl font-bold text-heading">{a.live}</dd></div>
                    <div><dt className="text-xs text-muted">Sessions held</dt><dd className="text-xl font-bold text-heading">{a.held}</dd></div>
                  </dl>
                  {Number(a.referred) > 0 && <div className="k-green"><p className="text-xs text-muted">{rate}% of referrals went live</p><div className="k-bar mt-1" aria-hidden><span style={{ width: `${Math.max(4, rate)}%` }} /></div></div>}
                  {a.pitch && <blockquote className="border-l-2 border-[var(--accent)] pl-3 text-sm text-muted">{a.pitch}</blockquote>}
                  {a.decision_note && <p className="text-xs text-muted">Last note: {a.decision_note}</p>}
                  <div className="max-w-md"><JsonForm compact url={`/api/ops/ambassadors/${a.fellow_id}`} submit="Record decision" done="Recorded" fields={[
                    { name: "to", label: `Decision for ${a.display_name}`, type: "select", options: a.status === "active" ? [["paused", "Pause"], ["ended", "End"]] : [["active", "Approve"], ["declined", "Decline"]] },
                    { name: "note", label: "Note the Kalamite will read" },
                  ]} /></div>
                </li>
              );
            })}
          </ul>
        )}
        {d.list.length === 0 && <div className="k-empty"><Icon name="megaphone" className="h-7 w-7" /><p>No applications yet.</p></div>}
        {d.list.length > 0 && shown.length === 0 && <div className="k-empty"><Icon name="search" className="h-7 w-7" /><p>No ambassadors match this filter. <Link href="/app/ops/ambassadors" className="font-semibold text-link underline">Show all</Link></p></div>}
      </section>

      <section aria-labelledby="ev-h" className="card k-orange p-6">
        <div className="flex items-start gap-3"><span className="k-icon"><Icon name="calendar" /></span><div className="min-w-0"><h2 id="ev-h" className="text-xl font-bold">Info sessions to approve</h2><p className="k-hint">Talks ambassadors want to run at their college. Approve or decline each one.</p></div></div>
        {d.events.length === 0 && <div className="k-empty mt-4"><Icon name="checkCircle" className="h-6 w-6" /><p>None.</p></div>}
        <ul className="mt-4 grid gap-3 lg:grid-cols-2">
          {d.events.map((e) => (
            <li key={e.id} className="grid gap-3 rounded-2xl border border-line bg-panel/50 p-4">
              <p><strong className="text-heading">{e.title}</strong></p>
              <p className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted">
                <span className="inline-flex items-center gap-1"><Icon name="user" className="h-3.5 w-3.5" /> {e.display_name}</span>
                <span className="inline-flex items-center gap-1"><Icon name="clock" className="h-3.5 w-3.5" /> {ist(e.planned_at)}</span>
                <span className="inline-flex items-center gap-1"><Icon name="pin" className="h-3.5 w-3.5" /> {e.venue}</span>
              </p>
              <div className="max-w-md"><JsonForm compact url={`/api/ops/ambassadors/events/${e.id}`} submit="Record decision" done="Recorded" fields={[
                { name: "to", label: "Decision", type: "select", options: [["approved", "Approve"], ["declined", "Decline"]] },
                { name: "note", label: "Note (optional)", optional: true },
              ]} /></div>
            </li>
          ))}
        </ul>
      </section>
    </div></section>
  );
}
