import Link from "next/link";
import { MascotPose } from "@/components/art/Mascot";

const WHATSAPP = "https://wa.me/919491584580?text=" + encodeURIComponent("Hi Robokalam, I'd like to know about classes for my child.");

/** What families find on Robokalam OS (each is a page there: classes, fees, report, certificates). */
const INSIDE: { icon: React.ReactNode; title: string; line: string }[] = [
  { icon: <path d="M4 5h16v14H4zM4 9h16M9 3v4M15 3v4" />, title: "Classes and timetable", line: "Upcoming classes, batches and attendance." },
  { icon: <path d="M3 7h18v10H3zM3 11h18M7 15h3" />, title: "Fees and receipts", line: "What's due, what's paid, and your receipts." },
  { icon: <path d="M5 19V9M10 19V5M15 19v-7M20 19v-4" />, title: "Progress reports", line: "How your child is doing, in plain words." },
  { icon: <path d="M12 3l2.5 5 5.5.8-4 3.9.9 5.5L12 15.6 7.1 18.2 8 12.7 4 8.8 9.5 8z" />, title: "Certificates", line: "Every certificate your child has earned." },
];

/**
 * The Parents & Learners door in OS mode: a hand-off to Robokalam OS, where family accounts live,
 * and a clear way in for families who aren't enrolled yet. Nothing is collected on this page.
 */
export function FamilyDoor({ osLogin, bookDemo }: { osLogin: string; bookDemo: string }) {
  return (
    <section className="relative overflow-hidden py-12 sm:py-20" style={{ viewTransitionName: "door-hero" }} data-family-door>
      <div className="wrap max-w-6xl">
        <div className="grid items-center gap-10 md:grid-cols-[1.25fr_1fr]">
          <div>
            <p className="eyebrow">Parents &amp; Learners</p>
            <h1 className="display-lg mt-3">Your family&apos;s Robokalam home.</h1>
            <p className="lede mt-4 max-w-xl">Classes, fees, progress and certificates all live on <strong>Robokalam OS</strong>, our learning platform. Sign in there with the login Robokalam set up for your family.</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href={osLogin} className="btn btn-primary !px-6 text-base" data-os-login>Continue to Robokalam OS <span aria-hidden>→</span></a>
              <span className="text-sm text-muted">Opens os.robokalam.in</span>
            </div>
            <ul className="mt-6 grid gap-2 text-sm text-muted">
              <li><strong className="text-heading">Parents:</strong> use the email or mobile number you gave Robokalam when you enrolled.</li>
              <li><strong className="text-heading">Learners:</strong> use the login your counsellor or trainer shared with you.</li>
              <li><strong className="text-heading">Can&apos;t sign in?</strong> <a className="text-link underline" href={WHATSAPP} target="_blank" rel="noopener">WhatsApp us</a> and we&apos;ll sort it out.</li>
            </ul>
          </div>
          <div className="relative mx-auto">
            <div aria-hidden className="absolute inset-6 -z-10 rounded-full blur-3xl" style={{ background: "var(--mist-gradient)" }} />
            <MascotPose pose="tablet" priority float className="h-64 w-auto sm:h-80" sizes="(min-width: 640px) 160px, 130px" />
          </div>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {INSIDE.map((x) => (
            <li key={x.title} className="card p-5">
              <svg aria-hidden viewBox="0 0 24 24" className="h-8 w-8 rounded-xl bg-panel p-1.5 text-brand" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{x.icon}</svg>
              <h2 className="mt-3 font-bold">{x.title}</h2>
              <p className="mt-1 text-sm text-muted">{x.line}</p>
            </li>
          ))}
        </ul>

        <div className="mt-12 grid items-center gap-6 overflow-hidden rounded-3xl p-6 sm:p-10 md:grid-cols-[auto_1fr]" style={{ background: "var(--mist-gradient)" }} data-enrol-panel>
          <MascotPose pose="wave" className="mx-auto h-40 w-auto sm:h-48" sizes="110px" />
          <div>
            <p className="eyebrow">Not a Robokalam family yet?</p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Enrol your child: start with a Free Build Session.</h2>
            <p className="mt-2 max-w-2xl text-heading/80">One free live session, online or at a centre. Your child finishes one real build, and you meet the team before deciding anything.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={bookDemo} className="btn btn-primary">Book a Free Build Session <span aria-hidden>→</span></a>
              <Link href="/learn" className="btn btn-ghost">See what kids build</Link>
              <a href={WHATSAPP} target="_blank" rel="noopener" className="btn btn-ghost">Ask on WhatsApp</a>
            </div>
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-muted">
          A school or a Kalamite? <Link className="underline" href="/login">Choose a different door</Link>
        </p>
      </div>
    </section>
  );
}

/** School or Kalamite door when the website's portals aren't switched on yet: a person, never a dead end. */
export function PortalComingSoon({ door }: { door: "school" | "educator" }) {
  const school = door === "school";
  return (
    <section className="py-12 sm:py-20" style={{ viewTransitionName: "door-hero" }} data-portal-soon>
      <div className="wrap grid max-w-5xl items-center gap-10 md:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="eyebrow">{school ? "Schools" : "Kalamites"}</p>
          <h1 className="display-lg mt-3">{school ? "School login is opening soon." : "Kalamite login is opening soon."}</h1>
          <p className="lede mt-4">{school ? "Your school dashboard (timetable, kit tickets, staff and Kalamite mentoring) is being switched on. Until then, your Robokalam coordinator has everything you need." : "Your Kalamite dashboard (gigs, earnings, training and support) is being switched on. Until then, your Kalamite coordinator has everything you need."}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={`https://wa.me/919491584580?text=${encodeURIComponent(school ? "Hi Robokalam, I need help with our school's account." : "Hi Robokalam, I'm a Kalamite and need help with my account.")}`} target="_blank" rel="noopener" className="btn btn-primary">WhatsApp us</a>
            <a href="mailto:info@robokalam.com" className="btn btn-ghost">info@robokalam.com</a>
            <Link href={school ? "/21c-lab" : "/kalamites/apply"} className="btn btn-ghost">{school ? "Bring Robokalam to your school" : "Apply to Kalamites"}</Link>
          </div>
          <p className="mt-6 text-sm text-muted"><Link className="underline" href="/login">Choose a different door</Link></p>
        </div>
        <MascotPose pose={school ? "board" : "laptop"} float className="mx-auto h-56 w-auto" sizes="200px" />
      </div>
    </section>
  );
}
