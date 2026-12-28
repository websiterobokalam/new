import Link from "next/link";
import { redirect } from "next/navigation";
import { schoolContext, ist } from "@/lib/schools/context";
import { schoolOverview, tickets, schoolFellowSessions } from "@/lib/schools/core";
import { tryIntegration, validate } from "@/lib/integrations";
import { TicketClock } from "@/components/school/TicketClock";
import { Icon } from "@/components/app/Icon";
import { Empty, PageHead, SectionHead } from "@/components/app/PageParts";
import { TourButton } from "@/components/app/GuidedTour";

export const metadata = { title: "School home" };

export default async function SchoolHome() {
  const { staff } = await schoolContext("/app/school");
  if (staff.role === "trainer") redirect("/app/trainer");
  const [o, open, fellows, certs] = await Promise.all([
    schoolOverview(staff.schoolId),
    tickets(staff.schoolId, { open: true }),
    schoolFellowSessions(staff.schoolId),
    staff.erpRef ? tryIntegration(() => validate().certificates(staff.erpRef!)) : Promise.resolve({ ok: false as const, reason: "not linked" }),
  ]);
  const upcoming = fellows.filter((f) => f.status !== "declined" && f.status !== "cancelled" && new Date(f.starts_at) > new Date()).slice(0, 4);
  const recorded = o.coverage.held + o.coverage.cancelled;
  const expected = recorded + o.coverage.unrecorded;

  const overdue = o.labs.reduce((n, l) => n + Number(l.overdue ?? 0), 0);
  const toConfirm = open.filter((t) => t.status === "resolved").length;
  const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
  // What needs a person at the school, most urgent first. Each links to the page where it's done.
  const todo: { icon: string; accent: string; text: string; href: string; cta: string }[] = [
    ...(overdue ? [{ icon: "alert", accent: "k-red", text: `${plural(overdue, "hardware ticket is", "hardware tickets are")} past the agreed fix time.`, href: "/app/school/tickets", cta: "See tickets" }] : []),
    ...(toConfirm ? [{ icon: "checkCircle", accent: "k-green", text: `${plural(toConfirm, "fix is", "fixes are")} waiting for you to check the kit works.`, href: "/app/school/tickets", cta: "Check fixes" }] : []),
    ...(o.coverage.uncovered ? [{ icon: "user", accent: "k-orange", text: `${plural(o.coverage.uncovered, "class has", "classes have")} no trainer on the timetable.`, href: "/app/school/timetable", cta: "Choose trainers" }] : []),
    ...(o.coverage.unrecorded ? [{ icon: "clock", accent: "k-purple", text: `${plural(o.coverage.unrecorded, "class is", "classes are")} waiting for the trainer to take attendance.`, href: "/app/school/timetable", cta: "Open timetable" }] : []),
    ...(o.labs.length && !expected ? [{ icon: "calendar", accent: "k-blue", text: "Add your weekly lab classes so trainers can see their week.", href: "/app/school/timetable", cta: "Add a class" }] : []),
  ];

  return (
    <section className="py-6 sm:py-10">
      <div className="wrap grid gap-8 [&>*]:min-w-0">
        <PageHead icon="school" eyebrow={<>{staff.schoolName} · {staff.city}</>} title="Your labs this month"
          action={<div className="grid justify-items-start gap-2 xl:justify-items-end">
            <a href="/api/school/audit" className="btn btn-ghost"><Icon name="inbox" className="h-4 w-4" /> Download audit report (CSV)</a>
            <span className="flex items-center gap-1 text-sm text-muted">New here? <TourButton /></span>
          </div>}>
          <p>How your Robokalam labs are doing: kit, classes, repairs and Kalamite sessions, all in one place.</p>
        </PageHead>

        <section className="card p-6" aria-labelledby="todo-h">
          <SectionHead id="todo-h" icon="inbox" accent="k-orange" title="Needs your attention" hint="Things only your school can do. Each one links to where you do it." />
          {todo.length === 0 ? <div className="mt-4"><Empty icon="checkCircle">Nothing needs you right now. Everything is up to date.</Empty></div> : (
            <ul className="mt-4 grid gap-2">
              {todo.map((x) => (
                <li key={x.text} className={`flex flex-wrap items-center gap-3 rounded-xl border border-line p-3 ${x.accent}`}>
                  <span className="k-icon"><Icon name={x.icon} className="h-5 w-5" /></span>
                  <span className="min-w-0 flex-1">{x.text}</span>
                  <Link href={x.href} className="font-semibold text-link underline underline-offset-4">{x.cta}</Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="card k-stat k-green p-5">
            <div className="flex items-center gap-2"><span className="k-icon !h-9 !w-9"><Icon name="calendar" className="h-4 w-4" /></span><h2 className="text-sm font-semibold text-muted">Class coverage, last 30 days</h2></div>
            <p className="mt-3 text-2xl font-bold text-heading">{expected ? `${o.coverage.held} of ${expected} classes held` : "No classes yet"}</p>
            <p className="mt-1 text-sm text-muted">
              {o.coverage.unrecorded ? `${o.coverage.unrecorded} not recorded yet. ` : ""}
              {o.coverage.total ? `Attendance ${Math.round((o.coverage.present / o.coverage.total) * 100)}%. ` : ""}
              {o.coverage.uncovered ? `${o.coverage.uncovered} timetable slot${o.coverage.uncovered > 1 ? "s have" : " has"} no trainer.` : "Every slot has a trainer."}
            </p>
          </div>
          <div className="card k-stat k-blue p-5">
            <div className="flex items-center gap-2"><span className="k-icon !h-9 !w-9"><Icon name="wrench" className="h-4 w-4" /></span><h2 className="text-sm font-semibold text-muted">Hardware fixes, last 90 days</h2></div>
            <p className="mt-3 text-2xl font-bold text-heading">{o.sla.resolved ? `${o.sla.met} of ${o.sla.resolved} on time` : "No fixes needed yet"}</p>
            <p className="mt-1 text-sm text-muted">Your contract: replacement within {staff.slaHours} hours of a ticket.</p>
          </div>
          <div className="card k-stat k-purple p-5">
            <div className="flex items-center gap-2"><span className="k-icon !h-9 !w-9"><Icon name="award" className="h-4 w-4" /></span><h2 className="text-sm font-semibold text-muted">Certificates</h2></div>
            {certs.ok
              ? <><p className="mt-3 text-2xl font-bold text-heading">{certs.data.issued} issued</p><p className="mt-1 text-sm text-muted">{certs.data.pending} waiting for a trainer&apos;s check. Each one can be verified on Validate.</p></>
              : <p className="mt-3 text-muted">Certificates appear here once Validate is connected for your school.</p>}
          </div>
        </div>

        <section aria-labelledby="health-h">
          <SectionHead id="health-h" icon="school" accent="k-teal" title="Lab health" hint="Each lab's equipment, open tickets and when it last had a class." />
          {o.labs.length === 0 && <div className="mt-4"><Empty icon="school">No labs yet. Robokalam adds your lab when it is installed.</Empty></div>}
          <ul className="mt-4 grid gap-4 md:grid-cols-2">
            {o.labs.map((l) => {
              const ok = l.faulty === 0 && l.overdue === 0;
              return (
                <li key={l.id} className={`card k-stat p-5 ${ok ? "k-green" : "k-gold"}`}>
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="text-lg font-bold">{l.name}{l.room ? <span className="font-normal text-muted"> · {l.room}</span> : null}</h3>
                    <span className="k-chip">{ok ? "All working" : "Needs attention"}</span>
                  </div>
                  <dl className="mt-3 grid grid-cols-3 gap-2 text-sm">
                    <div><dt className="text-muted">Equipment</dt><dd className="text-lg font-semibold text-heading">{l.assets - l.faulty} of {l.assets} working</dd></div>
                    <div><dt className="text-muted">Open tickets</dt><dd className="text-lg font-semibold text-heading">{l.open_tickets}{l.overdue ? ` (${l.overdue} overdue)` : ""}</dd></div>
                    <div><dt className="text-muted">Last class</dt><dd className="text-lg font-semibold text-heading">{l.last_held ? ist(l.last_held, { day: "numeric", month: "short" }) : "None yet"}</dd></div>
                  </dl>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="card p-6" aria-labelledby="tickets-h">
          <SectionHead id="tickets-h" icon="wrench" accent="k-purple" title="Open hardware tickets" hint="Broken or missing kit, with the time left to fix it under your contract."
            action={<Link href="/app/school/tickets" className="self-center font-semibold text-link underline-offset-4 hover:underline">Raise or view tickets</Link>} />
          {open.length === 0 ? <div className="mt-4"><Empty icon="checkCircle">Nothing open.</Empty></div> : (
            <ul className="mt-4 grid gap-2">
              {open.slice(0, 5).map((t) => (
                <li key={t.id} className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-2">
                  <span><span className="font-mono text-sm">{t.ref}</span> · {t.summary} · {t.lab}</span>
                  <TicketClock t={t} />
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card p-6" aria-labelledby="fellows-h">
          <SectionHead id="fellows-h" icon="sparkles" accent="k-blue" title="Kalamite sessions" hint="Vetted college students who run sessions in your lab, with your staff in the room."
            action={<Link href="/app/school/fellows" className="self-center font-semibold text-link underline-offset-4 hover:underline">Book a Kalamite</Link>} />
          {upcoming.length === 0 ? <div className="mt-4"><Empty icon="calendar">None booked.</Empty></div> : (
            <ul className="mt-4 grid gap-2">
              {upcoming.map((f) => (
                <li key={f.id} className="border-t border-line pt-2">{ist(f.starts_at)} · {f.grade_band} · {f.fellow ? `with ${f.fellow}` : f.status === "scheduled" ? "finding a Kalamite" : "waiting for Robokalam"}</li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </section>
  );
}
