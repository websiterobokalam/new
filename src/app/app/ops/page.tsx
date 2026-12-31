import Link from "next/link";
import { notFound } from "next/navigation";
import { OPS_SECTIONS } from "@/lib/ops/sections";
import { opsCounts } from "@/lib/ops/nav";
import { appContext } from "@/lib/app";
import { system } from "@/lib/db";
import { inr } from "@/lib/money";
import { StaffButton, SessionRecord } from "@/components/app/StaffActions";
import { Icon } from "@/components/app/Icon";
import { TourButton } from "@/components/app/GuidedTour";
import { ACCENTS } from "@/components/app/ConsoleNav";

export const metadata = { title: "Ops overview" };

/** Ops home: what needs attention across the console, then refund decisions and session records. */
export default async function Ops() {
  const { account } = await appContext("/app/ops");
  if (account.role !== "ops") notFound();
  const d = await system(async (c) => ({
    refunds: (await c.query("SELECT r.id, r.amount_paise, r.reason, r.decision, r.created_at, o.invoice_no FROM refund_requests r JOIN orders o ON o.id = r.order_id WHERE r.status = 'requested' ORDER BY r.created_at")).rows,
    sessions: (await c.query("SELECT bk.id, l.first_name, l.age_band, co.title, b.starts_at FROM bookings bk JOIN learners l ON l.id = bk.learner_id JOIN batches b ON b.id = bk.batch_id JOIN courses co ON co.id = b.course_id WHERE bk.status = 'confirmed' AND b.starts_at < now() + INTERVAL 1 DAY ORDER BY b.starts_at LIMIT 50")).rows,
    projects: (await c.query("SELECT id, title FROM projects ORDER BY world, level")).rows,
  }));
  const counts = await opsCounts();
  const waiting = OPS_SECTIONS.flatMap((s, si) => s.items.map((i) => ({ ...i, section: s.title, accent: ACCENTS[si % ACCENTS.length], n: counts[i.key] ?? 0 }))).filter((i) => i.n > 0 && i.key !== "home");
  const hour = Number(new Date().toLocaleString("en-IN", { hour: "numeric", hour12: false, timeZone: "Asia/Kolkata" }));
  return (
    <section className="py-8 lg:py-6">
      <div className="wrap grid gap-8">
        <header className="k-hero">
          <p className="eyebrow">Ops console</p>
          <h1 className="display-lg mt-1">{hour < 12 ? "Good morning." : hour < 17 ? "Good afternoon." : "Good evening."}</h1>
          <p className="lede mt-2">{waiting.length || d.refunds.length ? "Here's what's waiting for a person today." : "Nothing is waiting right now. Everything is up to date."}</p>
          <p className="mt-3 flex items-center gap-1 text-sm text-muted">New to the console? <TourButton /></p>
        </header>

        {waiting.length > 0 && (
          <section aria-labelledby="ops-waiting">
            <h2 id="ops-waiting" className="text-xl font-bold">Needs your attention</h2>
            <p className="k-hint">Queues where something is waiting for a person. Click one to open it.</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3" data-ops-waiting>
              {waiting.map((i) => (
                <li key={i.href}>
                  <Link href={i.href} className={`card k-stat k-lift ${i.accent} flex items-center gap-4 p-4`}>
                    <span className="k-icon !h-12 !w-12 text-lg font-extrabold">{i.n}</span>
                    <span className="min-w-0"><span className="block text-xs font-semibold uppercase tracking-wider text-muted">{i.section}</span><span className="block font-semibold text-heading">{i.label}</span><span className="block truncate text-sm text-muted">{i.hint}</span></span>
                    <span aria-hidden className="ml-auto text-muted"><Icon name="arrow" className="h-4 w-4" /></span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby="ops-all">
          <h2 id="ops-all" className="text-xl font-bold">Everything in Ops</h2>
            <p className="k-hint">Every Ops page, grouped by the job it's for.</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3" data-ops-sections>
            {OPS_SECTIONS.map((s, si) => ({ s, accent: ACCENTS[si % ACCENTS.length] })).filter(({ s }) => s.id !== "today").map(({ s, accent }) => (
              <div key={s.id} className={`card k-stat ${accent} p-5`}>
                <h3 className="font-bold text-heading">{s.title}</h3>
                <ul className="mt-3 grid gap-1">
                  {s.items.map((i) => (
                    <li key={i.href}>
                      <Link href={i.href} className="-mx-2 flex items-start gap-3 rounded-xl px-2 py-2 hover:bg-panel/60">
                        <span className="k-icon !h-8 !w-8 !rounded-lg"><Icon name={i.icon} className="h-4 w-4" /></span>
                        <span className="min-w-0"><span className="block text-sm font-semibold text-heading">{i.label}</span><span className="block text-xs text-muted">{i.hint}</span></span>
                        {counts[i.key] ? <span className="k-count ml-auto">{counts[i.key]}</span> : null}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="display-md">Refund requests ({d.refunds.length})</h2>
            <p className="k-hint">Parents asking for money back. The policy's suggestion is shown; a person decides.</p>
          {d.refunds.length === 0 && <div className="k-empty mt-4"><Icon name="checkCircle" className="h-6 w-6" /><p>No refund requests waiting.</p></div>}
          <ul className="mt-4 grid gap-3">
            {d.refunds.map((r) => (
              <li key={r.id} className="card grid gap-2 p-4">
                <p className="font-semibold">{r.invoice_no} · {inr(r.amount_paise)} · {new Date(r.created_at).toLocaleString("en-IN")}</p>
                <p className="text-sm">Parent says: {r.reason}</p>
                <p className="text-sm text-muted">Policy: {r.decision.explanation}</p>
                <div className="flex gap-2"><StaffButton url={`/api/ops/refunds/${r.id}`} data={{ decision: "approve" }} label="Approve and pay" /><StaffButton url={`/api/ops/refunds/${r.id}`} data={{ decision: "reject" }} label="Reject" tone="ghost" /></div>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="display-md">Sessions to record ({d.sessions.length})</h2>
            <p className="k-hint">One-to-one classes in the next day. Record what happened once each one ends.</p>
          {d.sessions.length === 0 && <div className="k-empty mt-4"><Icon name="calendar" className="h-6 w-6" /><p>No sessions to record in the next day.</p></div>}
          <ul className="mt-4 grid gap-3 md:grid-cols-2">
            {d.sessions.map((s) => (
              <li key={s.id} className="card grid gap-2 p-4">
                <p className="font-semibold">{s.title} · {s.first_name} ({s.age_band}) · {new Date(s.starts_at).toLocaleString("en-IN")}</p>
                <SessionRecord bookingId={s.id} projects={d.projects} />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}
