import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { osEnabled, osLinks, sitePortals } from "@/lib/os";
import { FamilyDoor, PortalComingSoon } from "@/components/login/FamilyDoor";
import { doors, type DoorId } from "@/content/site";
import { Suspense } from "react";
import { LearnerLogin } from "@/components/app/LearnerLogin";
import { FellowLogin, SchoolLogin } from "@/components/app/DoorLogin";
import { smsLoginAvailable } from "@/lib/auth/otp";
import { MascotPose } from "@/components/art/Mascot";
import { Icon } from "@/components/app/Icon";

// Rendered per request: which sign-in methods are on depends on this server's settings.
export const dynamic = "force-dynamic";
export const metadata: Metadata = { robots: { index: false } };

const copy: Record<DoorId, { title: string; who: string; notes: string[] }> = {
  learner: {
    title: "Learner login",
    who: "Parent's",
    notes: [
      "Parents sign in with their email and a one-time code. You manage your child's account, consent and data.",
      "Students under 18 sign in through a parent-managed or school-issued account, never on their own.",
    ],
  },
  school: { title: "School login", who: "Staff", notes: [] },
  educator: { title: "Kalamite login", who: "Your", notes: ["For vetted Kalamites. Not a Kalamite yet?"] },
};

export default async function DoorLogin({ params }: { params: Promise<{ door: string }> }) {
  const { door } = await params;
  const d = doors.find((x) => x.id === door);
  if (!d) notFound();
  // Families live on Robokalam OS. Schools and Kalamites use the website's own portals,
  // which in OS mode run only once the website has its own database.
  if (osEnabled() && d.id === "learner") return <FamilyDoor osLogin={osLinks.login("login-door")} bookDemo="/learn/build-session" />;
  if (!sitePortals()) return <PortalComingSoon door={d.id === "school" ? "school" : "educator"} />;
  const c = copy[d.id];
  const sms = smsLoginAvailable();
  if (d.id === "school") return <SchoolDoor sms={sms} />;
  return (
    <section className="py-12 sm:py-20" style={{ viewTransitionName: "door-hero" }}>
      <div className="wrap grid max-w-5xl gap-10 md:grid-cols-2">
        <div>
          <p className="eyebrow">{d.name} door</p>
          <h1 className="display-lg mt-3">{c.title}</h1>
          {c.notes.map((n) => <p key={n} className="mt-4 text-muted">{n}</p>)}
          {d.id === "educator" && <Link className="mt-2 inline-block font-semibold text-link underline" href="/kalamites/apply">Apply to Kalamites</Link>}
          <p className="mt-6 text-sm text-muted"><Link className="underline" href="/login">Choose a different door</Link></p>
          <MascotPose pose="laptop" className="mt-8 hidden h-40 w-auto md:block" sizes="180px" />
        </div>
        <div className="card p-6 sm:p-8">
          {d.id === "learner" ? <Suspense><LearnerLogin smsEnabled={sms} /></Suspense> : <Suspense><FellowLogin smsEnabled={sms} /></Suspense>}
          <p className="mt-4 text-xs text-muted">We send a one-time code each time, so there&apos;s no password to remember or leak.</p>
        </div>
      </div>
    </section>
  );
}

const SCHOOL_WHO: [string, string, string][] = [
  ["school", "School admins", "Run your lab timetable, staff list, hardware tickets and Kalamite bookings."],
  ["users", "Trainers and lab instructors", "See your week, take attendance and review students' projects."],
];
const SCHOOL_STEPS: [string, string][] = [
  ["Get added", "Your school admin adds your work email in Staff. For a new school, Robokalam adds the first admin."],
  ["Get a code", "Enter that email here and we send you a 6-digit code."],
  ["You're in", "Type the code. There's no password to remember or leak."],
];

/** The Schools door: who it's for, how sign-in works, and what to do if it doesn't. */
function SchoolDoor({ sms }: { sms: boolean }) {
  return (
    <section className="py-10 sm:py-16" style={{ viewTransitionName: "door-hero" }}>
      <div className="wrap grid max-w-5xl gap-10 md:grid-cols-[1.05fr_1fr]">
        <div className="min-w-0">
          <p className="eyebrow">Schools door</p>
          <h1 className="display-lg mt-3">School login</h1>
          <p className="mt-3 text-muted">For staff at schools with a Robokalam lab. Students use the school-issued AADHYA login from their trainer, not this page.</p>

          <h2 className="mt-8 text-lg font-bold">Who signs in here</h2>
          <ul className="mt-3 grid gap-3">
            {SCHOOL_WHO.map(([icon, who, what]) => (
              <li key={who} className="flex items-start gap-3">
                <span className="grid h-10 w-10 flex-none place-items-center rounded-xl bg-panel text-heading" aria-hidden><Icon name={icon} className="h-5 w-5" /></span>
                <span><strong className="text-heading">{who}</strong><span className="block text-sm text-muted">{what}</span></span>
              </li>
            ))}
          </ul>

          <h2 className="mt-8 text-lg font-bold">How signing in works</h2>
          <ol className="mt-3 grid gap-3">
            {SCHOOL_STEPS.map(([title, body], i) => (
              <li key={title} className="flex items-start gap-3">
                <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-heading text-sm font-bold text-bg" aria-hidden>{i + 1}</span>
                <span><strong className="text-heading">{title}</strong><span className="block text-sm text-muted">{body}</span></span>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm text-muted"><Link className="underline" href="/login">Choose a different door</Link></p>
        </div>

        <div className="grid content-start gap-4">
          <div className="card p-6 sm:p-8">
            <h2 className="text-xl font-bold">Sign in with your work email</h2>
            <p className="mb-5 mt-1 text-sm text-muted">Use the email your school added to its staff list.</p>
            <Suspense><SchoolLogin smsEnabled={sms} /></Suspense>
            <p className="mt-4 text-xs text-muted">We send a one-time code each time, so there&apos;s no password to remember or leak.</p>
          </div>
          <aside className="rounded-2xl border border-line bg-panel p-5 text-sm" aria-labelledby="school-help-h">
            <h2 id="school-help-h" className="flex items-center gap-2 font-bold text-heading"><Icon name="lifebuoy" className="h-4 w-4" />Can&apos;t sign in?</h2>
            <ul className="mt-2 grid list-disc gap-1.5 pl-5 text-muted">
              <li><strong className="text-heading">Told you&apos;re not on the staff list?</strong> Ask your school admin to add you in the School portal under People › Staff, using the same email you type here.</li>
              <li><strong className="text-heading">You&apos;re the school admin and it still says no?</strong> Robokalam sets up the first admin for each school. <Link className="font-semibold text-link underline" href="/contact">Contact us</Link> with your school&apos;s name.</li>
              <li><strong className="text-heading">No code yet?</strong> Check your spam folder, then use &quot;Send a new code&quot;.</li>
            </ul>
          </aside>
          <MascotPose pose="laptop" className="mx-auto hidden h-32 w-auto md:block" sizes="150px" />
        </div>
      </div>
    </section>
  );
}
