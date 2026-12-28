import { fellowContext } from "@/lib/fellows/context";
import { ambassadorView } from "@/lib/market/ambassadors";
import { collegesIn } from "@/lib/market/cities";
import { SITE } from "@/lib/site";
import { inr } from "@/lib/money";
import { JsonForm } from "@/components/app/JsonForm";
import { Icon } from "@/components/app/Icon";

export const metadata = { title: "Campus Ambassador" };
const STAGE: Record<string, string> = { applied: "Applied", vetting: "In checks", live: "Live", waitlisted: "Waitlisted", paused: "Paused", suspended: "Suspended", removed: "Left" };
const STAGE_ACCENT: Record<string, string> = { applied: "k-purple", vetting: "k-blue", live: "k-green", waitlisted: "k-gold", paused: "k-gold", suspended: "k-red", removed: "k-red" };
const STATUS: Record<string, { text: string; accent: string; icon: string }> = {
  applied: { text: "Applied, waiting for a person to review", accent: "k-purple", icon: "clock" },
  active: { text: "Active", accent: "k-green", icon: "checkCircle" },
  paused: { text: "paused", accent: "k-gold", icon: "pause" },
  declined: { text: "declined", accent: "k-red", icon: "x" },
  ended: { text: "ended", accent: "k-red", icon: "x" },
};
const EVENT_ACCENT: Record<string, string> = { proposed: "k-purple", approved: "k-blue", held: "k-green", declined: "k-red", cancelled: "k-red" };
const ist = (x: Date) => new Date(x).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });

export default async function Ambassador() {
  const { account, fellow } = await fellowContext("/app/fellow/ambassador");
  const [v, colleges] = await Promise.all([ambassadorView(account), collegesIn(fellow.city)]);
  const link = v.amb ? `${SITE.url}/kalamites/apply?ref=${v.amb.code}` : null;
  const referred = v.stages.reduce((a, s) => a + Number(s.n), 0);
  const most = Math.max(1, ...v.stages.map((s) => Number(s.n)));
  const st = v.amb ? STATUS[v.amb.status] ?? { text: v.amb.status, accent: "k-blue", icon: "dot" } : null;
  const rules = [
    { icon: "users", accent: "k-blue", text: "Talk to college students aged 18 and over. Never to school students or parents." },
    { icon: "message", accent: "k-orange", text: "Say \"steady part-time income\". No earnings figures beyond the published, dated examples." },
    { icon: "shield", accent: "k-purple", text: "No college logos, and never suggest your college endorses Robokalam." },
    { icon: "link", accent: "k-teal", text: "Use your link so we can count referrals. You see counts only, never names." },
    { icon: "trophy", accent: "k-gold", text: v.reward ? `Reward: ${inr(v.reward)} for each Kalamite you referred who goes live.` : "There is no referral reward yet. If one is approved, we'll tell you 14 days before it starts." },
  ];

  return (
    <section className="py-8 lg:py-6">
      <div className="wrap grid gap-6 [&>*]:min-w-0">
        <header className="k-hero grid gap-5 md:grid-cols-[1fr_auto] md:items-center">
          <div className="flex items-start gap-4">
            <span className="k-icon k-gold !h-14 !w-14"><Icon name="megaphone" className="h-7 w-7" /></span>
            <div>
              <p className="eyebrow">Campus Ambassadors</p>
              <h1 className="display-lg mt-1">Bring classmates who&apos;d teach well</h1>
              <p className="mt-2 max-w-2xl text-muted">Ambassadors run short info sessions at their college and help classmates apply. You recruit Kalamites only, never families or children, and you never promise earnings.</p>
            </div>
          </div>
          {v.amb && st && (
            <div className="flex flex-wrap gap-2 md:justify-end">
              <span className={`k-chip ${st.accent}`}><Icon name={st.icon} className="h-3.5 w-3.5" /> {v.amb.status}</span>
              <span className="k-chip k-teal"><Icon name="users" className="h-3.5 w-3.5" /> {referred} referred</span>
            </div>
          )}
        </header>

        <section className="card p-6" aria-labelledby="rules-h">
          <div className="flex items-start gap-3"><span className="k-icon k-orange"><Icon name="flag" /></span><div className="min-w-0"><h2 id="rules-h" className="text-xl font-bold">The rules</h2><p className="k-hint">What ambassadors may and may not say. Please read these before you talk to classmates.</p></div></div>
          <ul className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {rules.map((r) => (
              <li key={r.icon} className={`${r.accent} flex items-start gap-3 rounded-2xl border border-line bg-panel/50 p-4`}>
                <span className="k-icon !h-9 !w-9"><Icon name={r.icon} className="h-4 w-4" /></span>
                <span className="text-sm leading-relaxed">{r.text}</span>
              </li>
            ))}
          </ul>
        </section>

        {!v.amb && (
          <section className="grid gap-4 lg:grid-cols-[1fr_1.2fr]" aria-labelledby="apply-h">
            <div className="card p-6">
              <h2 className="text-lg font-bold">Are you ready?</h2>
            <p className="k-hint">What you need before you can apply. Each item turns to Yes once it's done.</p>
              <ul className="mt-3 grid gap-2 text-sm">
                {v.checks.checks.map((k) => (
                  <li key={k.label} className={`${k.ok ? "k-green" : "k-gold"} flex items-start gap-3`}>
                    <span className="k-icon !h-7 !w-7 !rounded-lg"><Icon name={k.ok ? "check" : "clock"} className="h-3.5 w-3.5" /></span>
                    <span><strong className="text-heading">{k.ok ? "Yes" : "Not yet"}</strong> · {k.label} <span className="text-muted">({k.detail})</span></span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="card k-orange p-6">
              <div className="flex items-start gap-3"><span className="k-icon"><Icon name="rocket" /></span><div className="min-w-0"><h2 id="apply-h" className="text-xl font-bold">Apply</h2><p className="k-hint">Pick your college and tell us how you'd reach classmates. A person reviews every application.</p></div></div>
              {colleges.length === 0 ? <p className="mt-3 text-muted">Your college isn&apos;t on our list for {fellow.city} yet. Ask your point of contact to add it.</p> : (
                <div className="mt-4"><JsonForm url="/api/fellow/ambassador" submit="Apply to be an ambassador" done="Applied. A person will reply." fields={[
                  { name: "collegeId", label: "Your college", type: "select", options: [["", "Choose"], ...colleges.map((c): [string, string] => [c.id, c.name])] },
                  { name: "pitch", label: "Why you, and how you'd reach classmates", type: "textarea" },
                ]} /></div>
              )}
            </div>
          </section>
        )}

        {v.amb && st && (
          <>
            <section className="grid gap-4 lg:grid-cols-[1.1fr_1fr]">
              <div className={`card ${st.accent} p-6`} aria-labelledby="me-h">
                <div className="flex items-start gap-3"><span className="k-icon"><Icon name="school" /></span><div className="min-w-0"><h2 id="me-h" className="text-xl font-bold">{v.amb.college}</h2><p className="k-hint">Your ambassador status, and the link to share with classmates.</p></div></div>
                <p className="mt-3"><strong>Status:</strong> {st.text}{v.amb.decision_note ? ` · ${v.amb.decision_note}` : ""}</p>
                {v.amb.status === "active" && link && (
                  <div className="mt-4 rounded-2xl border border-line bg-panel/60 p-4">
                    <p className="flex items-center gap-2 text-sm font-semibold text-heading"><Icon name="link" className="h-4 w-4" /> Your link</p>
                    <p className="mt-1 break-all"><code className="rounded bg-panel px-2 py-1">{link}</code></p>
                  </div>
                )}
              </div>
              <div className="card p-6" aria-labelledby="ref-h">
                <div className="flex items-start gap-3"><span className="k-icon k-teal"><Icon name="trending" /></span><div className="min-w-0"><h2 id="ref-h" className="text-xl font-bold">Your referrals</h2><p className="k-hint">How many classmates applied with your link, by stage. You see counts only, never names.</p></div></div>
                {v.stages.length === 0 ? <div className="k-empty mt-4"><Icon name="users" className="h-6 w-6" /><p>No referrals yet.</p></div> : (
                  <dl className="k-funnel mt-4">
                    {v.stages.map((s) => (
                      <div key={s.status} className={STAGE_ACCENT[s.status] ?? "k-blue"}>
                        <div className="flex items-baseline justify-between gap-3"><dt className="text-sm text-muted">{STAGE[s.status] ?? s.status}</dt><dd className="text-2xl font-bold text-heading">{s.n}</dd></div>
                        <div className="k-bar mt-1" aria-hidden><span style={{ width: `${Math.max(6, (Number(s.n) / most) * 100)}%` }} /></div>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
            </section>

            {v.amb.status === "active" && (
              <section className="grid gap-4 lg:grid-cols-[1.3fr_1fr]" aria-labelledby="ev-h">
                <div className="card p-6">
                  <div className="flex items-start gap-3"><span className="k-icon k-purple"><Icon name="calendar" /></span><div className="min-w-0"><h2 id="ev-h" className="text-xl font-bold">Info sessions</h2><p className="k-hint">Short talks you run at your college. Each one needs our approval before it happens.</p></div></div>
                  {v.events.length === 0 ? <div className="k-empty mt-4"><Icon name="calendar" className="h-6 w-6" /><p>No info sessions yet. Propose your first one.</p></div> : (
                    <ul className="k-timeline mt-5">
                      {v.events.map((e) => (
                        <li key={e.id} className={EVENT_ACCENT[e.status] ?? "k-blue"}>
                          <div className="flex flex-wrap items-center gap-2"><strong className="text-heading">{e.title}</strong><span className={`k-chip ${EVENT_ACCENT[e.status] ?? "k-blue"}`}>{e.status}</span></div>
                          <p className="mt-1 text-sm text-muted">{ist(e.planned_at)} · {e.venue}{e.attendees != null ? ` · ${e.attendees} attended` : ""}{e.note ? ` · ${e.note}` : ""}</p>
                          {e.status === "approved" && <div className="mt-2 max-w-xs"><JsonForm compact url={`/api/fellow/ambassador/events/${e.id}`} submit="Mark as held" done="Recorded" fields={[{ name: "attendees", label: `How many came to ${e.title}`, type: "number" }]} /></div>}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="card k-orange p-6">
                  <div className="flex items-start gap-3"><span className="k-icon"><Icon name="sparkles" /></span><div className="min-w-0"><h2 className="text-lg font-bold">Propose a session</h2><p className="k-hint">Suggest a date and a place on campus. We'll approve it or reply with a note.</p></div></div>
                  <div className="mt-4"><JsonForm url="/api/fellow/ambassador/events" submit="Propose an info session" done="Sent for approval" fields={[
                    { name: "title", label: "Title", defaultValue: "Teach with Kalamites: info session" },
                    { name: "plannedAt", label: "When", type: "datetime" },
                    { name: "venue", label: "Where on campus" },
                  ]} /></div>
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </section>
  );
}
