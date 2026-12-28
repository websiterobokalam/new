import type { Metadata } from "next";
import Link from "next/link";
import { listCourses, type Filters } from "@/lib/learn/catalogue";
import { FeeLine } from "@/components/FeeLine";
import { worlds } from "@/content/site";
import { DbDown } from "@/components/app/DbDown";
import { osEnabled } from "@/lib/os";
import { OsWorkshops } from "@/components/OsWorkshops";
import { programmes } from "@/content/site";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Courses", description: "Find a Robokalam robotics, coding, IoT or AI course for your child by age, language, online or offline, and time. Hyderabad, Warangal and online.", alternates: { canonical: "/courses" } };

const LANG: Record<string, string> = { en: "English", te: "Telugu", hi: "Hindi" };
const WORLD_KEYS: Record<string, string> = { "financial-literacy": "finlit" };
/** Everything else we offer beyond the tracks, each with its own page. */
const MORE: [string, string, string, string, string][] = [
  ["/one-to-one", "Online", "One-to-one classes", "A Kalamite teaches your child alone, with you supervising.", "How it works"],
  ["/kits", "At home", "ASHAER Box", "A STEAM kit with activity cards and projects to build at home.", "See the box"],
  ["/internships", "College", "Internships", "Build software, hardware and lessons for real projects.", "See internships"],
  ["/kalamites", "College", "Become a Kalamite", "Get vetted, then teach children and get paid.", "About Kalamites"],
];

export default async function CoursesPage({ searchParams }: { searchParams: Promise<Filters> }) {
  const sp = await searchParams;
  if (osEnabled()) {
    return (
      <section className="py-10 sm:py-16">
        <div className="wrap grid gap-14">
          <div className="max-w-3xl">
            <p className="eyebrow">Courses</p>
            <h1 className="display-lg mt-3">Find the right track.</h1>
            <p className="lede mt-3">Every track starts with one workshop. Book a seat, see your child build, and our counsellor suggests the next step and batch.</p>
          </div>
          <section aria-labelledby="tracks-h" className="grid gap-5">
          <div><h2 id="tracks-h" className="text-2xl font-bold text-heading">Ashaer tracks and camps</h2><p className="mt-1 text-muted">Step-by-step tracks by age, plus holiday camps and bootcamps.</p></div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-label="Tracks">
            {programmes.map((p) => (
              <li key={p.slug} className="flex"><Link href={`/programs/${p.slug}`} className="solution-card flex w-full flex-col p-6">
                <p className="eyebrow !text-xs">{p.age ? `Age ${p.age}+` : "Teens and college"}</p>
                <h2 className="mt-2 text-lg font-semibold text-heading">{p.name}</h2>
                <p className="mt-2 text-muted">{p.outcome}</p>
                <span className="mt-auto pt-4 font-semibold text-link">See the track →</span>
              </Link></li>
            ))}
          </ul>
          </section>

          <section aria-labelledby="subjects-h" className="grid gap-5">
            <div><h2 id="subjects-h" className="text-2xl font-bold text-heading">Explore by subject</h2><p className="mt-1 text-muted">Six subjects run through every track. Pick one your child is curious about and start with a free build session.</p></div>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-label="Subjects">
              {worlds.map((w) => (
                <li key={w.id} className="flex"><Link href={`/learn/build-session?interest=${w.id}`} className="solution-card flex w-full flex-col p-6">
                  <span aria-hidden className="h-1.5 w-10 rounded-full" style={{ background: w.accent }} />
                  <h3 className="mt-3 text-lg font-semibold text-heading">{w.name}</h3>
                  <p className="mt-2 text-muted">{w.line}</p>
                  {w.note && <p className="mt-2 text-sm text-muted">{w.note}</p>}
                  <span className="mt-auto pt-4 font-semibold text-link">Try a free build session →</span>
                </Link></li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="more-h" className="grid gap-5">
            <div><h2 id="more-h" className="text-2xl font-bold text-heading">More ways to learn</h2><p className="mt-1 text-muted">For learners who want to go further, learn at home, or learn by teaching.</p></div>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="More ways to learn">
              {MORE.map(([href, tag, name, line, cta]) => (
                <li key={href} className="flex"><Link href={href} className="solution-card flex w-full flex-col p-6">
                  <p className="eyebrow !text-xs">{tag}</p>
                  <h3 className="mt-2 text-lg font-semibold text-heading">{name}</h3>
                  <p className="mt-2 text-muted">{line}</p>
                  <span className="mt-auto pt-4 font-semibold text-link">{cta} →</span>
                </Link></li>
              ))}
            </ul>
          </section>
          <OsWorkshops medium="courses" />
        </div>
      </section>
    );
  }
  const f: Filters = { ...sp, world: sp.world ? (WORLD_KEYS[sp.world] ?? sp.world) : undefined };
  let courses;
  try { courses = await listCourses(f); } catch { return <DbDown />; }
  const sel = (name: keyof Filters, label: string, opts: [string, string][]) => (
    <label className="field min-w-0"><span className="text-sm">{label}</span>
      <select name={name} defaultValue={f[name] ?? ""} className="input">
        <option value="">Any</option>
        {opts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </label>
  );
  return (
    <section className="py-10 sm:py-16">
      <div className="wrap grid gap-8">
        <header>
          <p className="eyebrow">Courses</p>
          <h1 className="display-lg mt-2">Find a course.</h1>
          <p className="lede mt-2">Small live batches. Every course ends with something your child built.</p>
        </header>
        <form className="card grid grid-cols-2 gap-3 p-4 sm:grid-cols-3 lg:grid-cols-6" method="get" role="search" aria-label="Filter courses">
          {sel("age", "Age", [["6-8", "6–8"], ["9-11", "9–11"], ["12-14", "12–14"], ["15-17", "15–17"]])}
          {sel("world", "World", worlds.map((w) => [w.id, w.name]))}
          {sel("lang", "Language", [["en", "English"], ["te", "Telugu"], ["hi", "Hindi"]])}
          {sel("mode", "Where", [["online", "Online"], ["offline", "At a centre"]])}
          {sel("time", "Time", [["morning", "Morning"], ["afternoon", "Afternoon"], ["evening", "Evening"]])}
          <div className="flex items-end gap-2"><button className="btn btn-primary w-full">Filter</button></div>
        </form>
        {courses.length === 0 ? (
          <div className="card p-8 text-center">
            <p className="text-xl font-bold text-heading">No courses match these filters yet.</p>
            <p className="mt-2 text-muted">Try fewer filters, or start with a Free Build Session.</p>
            <div className="mt-4 flex justify-center gap-3"><Link href="/courses" className="btn btn-ghost">Clear filters</Link><Link href="/learn/build-session" className="btn btn-primary">Book a Free Build Session</Link></div>
          </div>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((c) => (
              <li key={c.id} className="card flex flex-col p-6">
                <p className="text-sm font-semibold text-link">Age {c.age_min}{c.age_max ? `–${c.age_max}` : "+"} · {worlds.find((w) => w.id === c.world)?.name}</p>
                <h2 className="mt-1 text-xl font-bold">{c.title}</h2>
                {c.format === "one_to_one" && <p className="mt-1 text-sm font-semibold text-heading">One-to-one · online · <Link className="underline" href="/one-to-one">parent-supervised</Link></p>}
                {c.programme === "Kalamite's Own Course" && <p className="mt-1 text-sm font-semibold text-heading">Kalamite&apos;s Own Course · reviewed by Robokalam</p>}
                <p className="mt-2 text-muted">{c.outcome}</p>
                <dl className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 text-sm">
                  <div><dt className="text-muted">Batch</dt><dd className="font-semibold">{c.format === "one_to_one" ? "One learner" : `Up to ${c.batch_size_max}`}</dd></div>
                  <div><dt className="text-muted">Classes</dt><dd className="font-semibold">{c.sessions}</dd></div>
                  <div><dt className="text-muted">Next start</dt><dd className="font-semibold">{c.next_start ? new Date(c.next_start).toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "Asia/Kolkata" }) : "To be scheduled"}</dd></div>
                  <div><dt className="text-muted">Language</dt><dd className="font-semibold">{c.languages.map((l) => LANG[l] ?? l).join(", ") || "—"}</dd></div>
                  <div><dt className="text-muted">Educator</dt><dd className="font-semibold">{c.educator ?? "Assigned soon"}</dd></div>
                  <div><dt className="text-muted">Kit</dt><dd className="font-semibold">{c.kit ?? "None needed"}</dd></div>
                  <div className="col-span-2"><dt className="text-muted">Fee</dt><dd className="font-semibold text-heading"><FeeLine fee={c.fee_paise} approved={c.fee_approved} sample={c.sample} /></dd></div>
                </dl>
                <Link href={`/courses/${c.slug}`} className="btn btn-primary mt-5 self-start">See times</Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
