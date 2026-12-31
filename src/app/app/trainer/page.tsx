import Link from "next/link";
import { schoolContext, ist, WORLD_LABEL } from "@/lib/schools/context";
import { weekSessions, istDate } from "@/lib/schools/core";
import { Icon } from "@/components/app/Icon";
import { Empty, PageHead, SectionHead } from "@/components/app/PageParts";
import { TourButton } from "@/components/app/GuidedTour";

export const metadata = { title: "Trainer home" };

export default async function TrainerHome() {
  const { staff, account } = await schoolContext("/app/trainer");
  const week = await weekSessions(staff.schoolId, { trainerId: account.id });
  const today = istDate(new Date());
  const now = Date.now();
  const toRecord = week.filter((s) => s.status === "planned" && new Date(s.starts_at).getTime() <= now + 15 * 60_000);

  return (
    <section className="py-6 sm:py-10">
      <div className="wrap grid gap-8 [&>*]:min-w-0">
        <PageHead icon="calendar" eyebrow={staff.schoolName} title={`Hello ${staff.displayName.split(" ")[0]}.`}
          action={<span className="flex items-center gap-1 text-sm text-muted">New here? <TourButton /></span>}>
          <p>{toRecord.length ? `${toRecord.length} class${toRecord.length > 1 ? "es" : ""} waiting for attendance.` : "Attendance is up to date."}</p>
        </PageHead>

        <section aria-labelledby="week-h">
          <SectionHead id="week-h" icon="calendar" accent="k-orange" title="Your week" hint="Your lab classes from Monday to Sunday. Open a class for the lesson plan and attendance." />
          {week.length === 0 && <div className="mt-4"><Empty icon="calendar">No classes assigned to you yet. Your school admin sets the timetable.</Empty></div>}
          <ul className="mt-4 grid gap-3">
            {week.map((s) => {
              const isToday = istDate(new Date(s.starts_at)) === today;
              const accent = s.status === "held" ? "k-green" : s.status === "cancelled" ? "k-gold" : isToday ? "k-orange" : "k-blue";
              return (
                <li key={s.id} className={`card k-stat flex flex-wrap items-center justify-between gap-3 p-4 ${accent}`}>
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="k-icon"><Icon name={s.status === "held" ? "checkCircle" : s.status === "cancelled" ? "x" : "clock"} className="h-5 w-5" /></span>
                    <span className="min-w-0">
                      {isToday && <strong className="mr-2 text-heading">Today</strong>}
                      {ist(s.starts_at)} · <strong className="text-heading">{s.label}</strong> · {WORLD_LABEL[s.world]} · {s.lab}
                      <span className="block text-sm text-muted">{s.status === "held" ? `Recorded · ${s.present} of ${s.total} present` : s.status === "cancelled" ? "Marked not held" : `${s.students} students · ${s.duration_min} min`}</span>
                    </span>
                  </span>
                  <Link className={`btn ${s.status === "planned" && isToday ? "btn-primary" : "btn-ghost"} !min-h-10 text-sm`} href={`/app/trainer/sessions/${s.id}`}>{s.status === "planned" ? "Open class" : "View"}<span className="sr-only">: {s.label}, {ist(s.starts_at)}</span></Link>
                </li>
              );
            })}
          </ul>
        </section>

        <div className="grid gap-4 md:grid-cols-2">
          <Link href="/app/school/tickets" className="card k-lift flex items-start gap-3 p-5"><span className="k-icon k-purple"><Icon name="wrench" className="h-5 w-5" /></span><div><h2 className="text-lg font-bold">Kit or hardware problem?</h2><p className="mt-1 text-muted">Raise a ticket. The replacement clock starts at once.</p></div></Link>
          <Link href="/app/school/fellows" className="card k-lift flex items-start gap-3 p-5"><span className="k-icon k-blue"><Icon name="users" className="h-5 w-5" /></span><div><h2 className="text-lg font-bold">Kalamite mentoring</h2><p className="mt-1 text-muted">Observe Kalamites who teach at your school and score the session.</p></div></Link>
        </div>
      </div>
    </section>
  );
}
