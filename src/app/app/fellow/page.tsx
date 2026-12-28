import Link from "next/link";
import { fellowContext } from "@/lib/fellows/context";
import { CalendarSubscribe } from "@/components/app/CalendarSubscribe";
import { STEPS, STEP_LABEL, PILOT } from "@/lib/fellows/core";
import { earnings } from "@/lib/fellows/earnings";
import { asAccount } from "@/lib/auth/session";
import { inr } from "@/lib/money";
import { JsonForm } from "@/components/app/JsonForm";
import { tierLabel } from "@/lib/fellows/gigs";
import { Icon } from "@/components/app/Icon";
import { TourButton } from "@/components/app/GuidedTour";

export const metadata = { title: "Kalamite home" };

const STEP_HREF: Partial<Record<(typeof STEPS)[number], string>> = { subject_test: "/app/fellow/test", demo: "/app/fellow/demo", identity: "/app/fellow/checks", background: "/app/fellow/checks", references: "/app/fellow/checks", academy: "/app/fellow/academy", terms: "/app/fellow/terms", shadow: "/app/fellow/gigs", co_teach: "/app/fellow/gigs" };
const STEP_ICON: Record<(typeof STEPS)[number], string> = { subject_test: "book2", demo: "play", identity: "user", background: "shield", references: "users", academy: "award", terms: "scale", shadow: "school", co_teach: "star" };
/** Each step state gets its own colour and icon, so progress reads at a glance. */
const STATE: Record<string, { accent: string; icon: string }> = { passed: { accent: "k-green", icon: "checkCircle" }, submitted: { accent: "k-blue", icon: "clock" }, failed: { accent: "k-red", icon: "alert" }, pending: { accent: "k-gold", icon: "circle" } };
const STATUS_ACCENT: Record<string, string> = { live: "k-green", vetting: "k-blue", waitlisted: "k-gold", applied: "k-purple", paused: "k-gold", suspended: "k-red", removed: "k-red" };

const QUICK = [
  { href: "/app/fellow/gigs", label: "Gig board", hint: "Teaching work for you", icon: "briefcase", accent: "k-orange" },
  { href: "/app/fellow/earnings", label: "Earnings", hint: "Paid weekly", icon: "wallet", accent: "k-green" },
  { href: "/app/fellow/growth", label: "Growth", hint: "Tier and ratings", icon: "trending", accent: "k-blue" },
  { href: "/app/fellow/courses", label: "My course", hint: "Build your own", icon: "book", accent: "k-purple" },
  { href: "/app/fellow/ambassador", label: "Ambassador", hint: "Bring classmates", icon: "megaphone", accent: "k-gold" },
  { href: "/app/messages", label: "Messages", hint: "Parents and team", icon: "message", accent: "k-teal" },
];

export default async function FellowHome() {
  const { account, fellow, steps } = await fellowContext("/app/fellow");
  const e = await earnings(account);
  const today = await asAccount(account, async (c) => (await c.query(
    `SELECT g.id, g.title, g.starts_at, g.mode, g.location FROM gig_assignments ga JOIN gigs g ON g.id = ga.gig_id
     WHERE ga.fellow_id = $1 AND ga.status = 'accepted' AND g.starts_at > now() - INTERVAL 3 HOUR ORDER BY g.starts_at LIMIT 5`, [account.id])).rows);
  const exam = fellow.exam_mode_until && new Date(fellow.exam_mode_until) >= new Date(new Date().toDateString());
  const done = STEPS.filter((s) => steps[s].status === "passed").length;
  const pct = Math.round((done / STEPS.length) * 100);
  const next = STEPS.find((s) => steps[s].status !== "passed");
  const first = fellow.display_name.split(" ")[0];
  const initials = fellow.display_name.split(/\s+/).map((w: string) => w[0]).slice(0, 2).join("").toUpperCase();

  return (
    <section className="py-8 lg:py-6">
      <div className="wrap grid gap-6 [&>*]:min-w-0">
        {/* Welcome */}
        <header className="k-hero grid gap-5 xl:grid-cols-[1fr_auto] xl:items-center">
          <div className="flex items-start gap-4">
            <span className="k-avatar h-14 w-14 text-lg" aria-hidden>{initials}</span>
            <div className="min-w-0">
              <p className="eyebrow">{tierLabel(fellow.tier)} · {fellow.status}</p>
              <h1 className="display-lg mt-1">Hey {first}.</h1>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className={`k-chip ${STATUS_ACCENT[fellow.status] ?? "k-blue"}`}><Icon name="dot" className="h-3 w-3" /> {fellow.status === "live" ? "Live and teaching" : fellow.status === "vetting" ? "In checks" : fellow.status}</span>
                <span className="k-chip k-purple"><Icon name="star" className="h-3.5 w-3.5" /> {tierLabel(fellow.tier)}</span>
                <span className="k-chip k-teal"><Icon name="pin" className="h-3.5 w-3.5" /> {fellow.city}</span>
                {exam && <span className="k-chip k-gold"><Icon name="pause" className="h-3.5 w-3.5" /> Exam Mode</span>}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3 xl:flex-col xl:items-end">
            <span className="flex items-center gap-1 text-sm text-muted">New here? <TourButton /></span>
            {fellow.status === "live" && <Link href="/app/fellow/gigs" className="btn btn-primary"><Icon name="briefcase" className="h-4 w-4" /> Open gig board</Link>}
            {fellow.status === "vetting" && next && STEP_HREF[next] && <Link href={STEP_HREF[next]!} className="btn btn-primary"><Icon name="arrow" className="h-4 w-4" /> Next: {STEP_LABEL[next]}</Link>}
          </div>
        </header>

        {fellow.status === "waitlisted" && (
          <div className="card k-gold flex items-start gap-4 p-6"><span className="k-icon"><Icon name="clock" /></span><div><p className="text-lg font-semibold text-heading">You&apos;re on the waitlist.</p><p className="mt-1 text-muted">The pilot runs in {PILOT.city} first. We&apos;ll message you when your city opens. Nothing for you to do now.</p></div></div>
        )}

        {/* This week */}
        {fellow.status === "live" && (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              ["Today and next", today.length ? `${today.length} session${today.length > 1 ? "s" : ""}` : "None booked", "calendar", "k-orange"],
              ["Earned this week", inr(e.week.net), "wallet", "k-green"],
              ["Next payout", `${e.nextPayout.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })} · ${inr(e.unpaidNet)}`, "sparkles", "k-gold"],
              ["Weekly cap", `${fellow.weekly_cap_hours} hours`, "clock", "k-blue"],
            ].map(([k, v, icon, accent], i) => (
              <div key={k} className={`card k-stat k-lift ${accent} flex items-start gap-4 p-5`}>
                <span className="k-icon"><Icon name={icon} /></span>
                <div className="min-w-0"><p className="text-sm text-muted">{k}</p><p className="mt-0.5 text-xl font-bold text-heading">{v}</p></div>
              </div>
            ))}
          </div>
        )}

        {today.length > 0 && (
          <section className="card k-orange p-6" aria-labelledby="sessions-h">
            <div className="flex items-start gap-3"><span className="k-icon"><Icon name="calendar" /></span><div className="min-w-0"><h2 id="sessions-h" className="text-xl font-bold">Your sessions</h2><p className="k-hint">Classes you've accepted that start soon. Open Teach mode when it's time.</p></div></div>
            <ul className="mt-4 grid gap-2">{today.map((g) => (
              <li key={g.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-panel/60 px-4 py-3">
                <span className="min-w-0"><strong className="text-heading">{g.title}</strong> <span className="text-muted">· {new Date(g.starts_at).toLocaleString("en-IN", { weekday: "short", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" })} · {g.mode === "online" ? "Online" : g.location}</span></span>
                <Link className="btn btn-ghost !min-h-10 text-sm" href={`/app/fellow/gigs/${g.id}`}><Icon name="play" className="h-4 w-4" /> Teach mode</Link>
              </li>
            ))}</ul>
          </section>
        )}

        {/* Path to teaching */}
        {fellow.status !== "waitlisted" && (
          <section aria-labelledby="journey-h" className="card p-6">
            <div className="flex flex-wrap items-center gap-5">
              <div className="k-ring" style={{ "--p": pct } as React.CSSProperties} role="img" aria-label={`${done} of ${STEPS.length} steps passed`}>
                <span className="text-center"><span className="block text-2xl font-extrabold text-heading">{done}/{STEPS.length}</span><span className="text-[11px] font-semibold uppercase tracking-wider text-muted">steps</span></span>
              </div>
              <div className="min-w-0 flex-1">
                <h2 id="journey-h" className="display-md">Your path to teaching <span className="text-base font-normal text-muted">· {done} of {STEPS.length}</span></h2>
                <p className="k-hint">Nine steps that keep children safe and show you can teach. Finish them to start getting paid work.</p>
                <p className="mt-1 text-muted">{done === STEPS.length ? "Every step is done." : next ? <><strong className="text-heading">{`Next up: ${STEP_LABEL[next]}`}</strong>. Each step unlocks the one after it.</> : null}</p>
              </div>
            </div>
            <ol className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {STEPS.map((s, i) => {
                const st = STATE[steps[s].status] ?? STATE.pending;
                return (
                  <li key={s} className={`k-lift ${st.accent} flex items-center justify-between gap-3 rounded-2xl border border-line bg-panel/50 p-4`}>
                    <span className="flex min-w-0 items-center gap-3">
                      <span className="k-icon !h-10 !w-10"><Icon name={steps[s].status === "passed" ? "check" : STEP_ICON[s]} className="h-4 w-4" /></span>
                      <span className="min-w-0"><span className="block font-mono text-[11px] text-muted">STEP {String(i + 1).padStart(2, "0")}</span> <span className="font-semibold text-heading">{STEP_LABEL[s]}</span>
                        <span className="mt-1 block"><span className={`k-chip ${st.accent}`}>{steps[s].status}</span></span></span>
                    </span>
                    {steps[s].status !== "passed" && STEP_HREF[s] && <Link className="flex-none text-sm font-semibold text-link underline underline-offset-4" href={STEP_HREF[s]!}>Go</Link>}
                  </li>
                );
              })}
            </ol>
            {fellow.status === "vetting" && done === STEPS.length && <p className="mt-4 font-semibold text-heading">All steps passed. Our team will switch you live shortly.</p>}
          </section>
        )}

        {/* Quick actions */}
        <section aria-labelledby="quick-h">
          <h2 id="quick-h" className="text-lg font-bold">Quick actions</h2>
            <p className="k-hint">Shortcuts to the pages you'll use most.</p>
          <ul className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
            {QUICK.map((q, i) => (
              <li key={q.href}>
                <Link href={q.href} className={`card k-lift ${q.accent} grid h-full gap-3 p-4`}>
                  <span className="k-icon"><Icon name={q.icon} /></span>
                  <span><span className="block font-semibold text-heading">{q.label}</span><span className="text-xs text-muted">{q.hint}</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          <div className="card k-gold p-6">
            <div className="flex items-start gap-3"><span className="k-icon"><Icon name="pause" /></span><div className="min-w-0"><h2 className="text-xl font-bold">Exam Mode</h2></div></div>
            <p className="mt-2 text-muted">{exam ? `On until ${new Date(fellow.exam_mode_until!).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}. No new gigs, no effect on your tier.` : "Pause all gigs during exams. No effect on your tier."}</p>
            <div className="mt-4">
              {exam ? <JsonForm url="/api/fellow/exam-mode" fixed={{ until: null }} fields={[]} submit="Turn Exam Mode off" done="Exam Mode off" compact />
                : <JsonForm url="/api/fellow/exam-mode" fields={[{ name: "until", label: "Pause until", type: "date" }]} submit="Turn on Exam Mode" done="Exam Mode on" compact />}
            </div>
          </div>
          <div className="card k-teal p-6">
            <div className="flex items-start gap-3"><span className="k-icon"><Icon name="user" /></span><div className="min-w-0"><h2 className="text-xl font-bold">Your point of contact</h2></div></div>
            <p className="mt-2 text-muted">{fellow.point_of_contact ?? "Assigned when you go live. They speak English, Telugu or Hindi."}</p>
            <Link href="/app/fellow/support" className="mt-4 inline-flex items-center gap-2 font-semibold text-link underline underline-offset-4"><Icon name="lifebuoy" className="h-4 w-4" /> Help, disputes and your rights</Link>
          </div>
        </section>
        {fellow.status === "live" && <CalendarSubscribe accountId={account.id} what="gigs" />}
      </div>
    </section>
  );
}
