import type { Metadata } from "next";
import Link from "next/link";
import { DoorLink } from "@/components/motion/DoorTransition";
import { MascotPose, type Pose } from "@/components/art/Mascot";
import { osEnabled } from "@/lib/os";
import type { DoorId } from "@/content/site";

export const metadata: Metadata = { title: "Login", robots: { index: false } };
export const dynamic = "force-dynamic";

/** The three doors, in the words people use for themselves. */
const DOORS: { id: DoorId; title: string; who: string; pose: Pose; inside: string[]; cta: string; accent: string }[] = [
  {
    id: "learner",
    title: "Parents & Learners",
    who: "Families of Robokalam learners",
    pose: "reading",
    inside: ["Classes and timetable", "Fees and receipts", "Progress reports and certificates"],
    cta: "Parent & learner login",
    accent: "var(--color-sky)",
  },
  {
    id: "school",
    title: "Schools",
    who: "Principals, school admins and trainers",
    pose: "board",
    inside: ["School home and timetable", "Kit and hardware tickets", "Staff and Kalamite mentoring"],
    cta: "School login",
    accent: "var(--color-aqua)",
  },
  {
    id: "educator",
    title: "Kalamites",
    who: "College students who teach with us",
    pose: "laptop",
    inside: ["Gig board and earnings", "Training and growth", "Messages and support"],
    cta: "Kalamite login",
    accent: "var(--color-leaf)",
  },
];

export default function LoginPage() {
  const os = osEnabled();
  return (
    <section className="relative overflow-hidden py-12 sm:py-20" data-login-doors>
      <div className="wrap">
        <p className="eyebrow text-center">Login</p>
        <h1 className="display-lg mt-3 text-center">Which door is yours?</h1>
        <p className="lede mx-auto mt-3 max-w-2xl text-center">Pick who you are and we&apos;ll take you to the right place.</p>
        <ul className="mx-auto mt-10 grid max-w-6xl gap-5 md:grid-cols-3">
          {DOORS.map((d) => (
            <li key={d.id} data-door-card data-door={d.id} className="door-tile grad-border card flex flex-col p-6" style={{ "--door-accent": d.accent } as React.CSSProperties}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-muted">{d.who}</p>
                  <h2 className="mt-1 text-2xl font-bold sm:text-3xl">{d.title}</h2>
                </div>
                <MascotPose pose={d.pose} className="h-24 w-auto shrink-0" sizes="96px" />
              </div>
              <ul className="mt-4 grid gap-2 text-sm">
                {d.inside.map((x) => (
                  <li key={x} className="flex items-center gap-2"><span aria-hidden className="h-2 w-2 shrink-0 rounded-full" style={{ background: d.accent }} />{x}</li>
                ))}
              </ul>
              {d.id === "learner" && os && <p className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-panel px-3 py-1 text-xs font-semibold text-heading">Opens Robokalam OS</p>}
              <div className="mt-auto pt-6"><DoorLink href={`/login/${d.id}`} className="btn btn-primary w-full justify-center">{d.cta} <span aria-hidden>→</span></DoorLink></div>
            </li>
          ))}
        </ul>
        <div className="mx-auto mt-12 max-w-4xl rounded-3xl border border-line bg-surface p-6 text-center sm:p-8">
          <h2 className="text-xl font-bold">New to Robokalam?</h2>
          <p className="mt-2 text-muted">You don&apos;t need an account to start.</p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link href="/learn/build-session" className="btn btn-primary">Book a Free Build Session</Link>
            <Link href="/21c-lab" className="btn btn-ghost">Bring Robokalam to your school</Link>
            <Link href="/kalamites/apply" className="btn btn-ghost">Become a Kalamite</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
