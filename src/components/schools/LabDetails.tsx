import Link from "next/link";
import { Section, SectionHead } from "@/components/Section";
import { labBenefits, deliveryModes, labModules, classroomWay, sessionPlan, labRoom, supportTeam, labPlans } from "@/content/labProposal";
import { ashaerGrades, ashaerTotal } from "@/content/ashaer";

/** What a school gets with a permanent 21C Lab, and the two ways we deliver. */
export function LabBenefits() {
  return (
    <Section id="what-you-get" label="Permanent lab setup" className="scroll-mt-20">
      <div className="wrap">
        <SectionHead eyebrow="Permanent lab setup" title="A Robotics & AI Lab inside your school." lede="We provide every piece of equipment and material, and train both your teachers and your students." />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {labBenefits.map((b, i) => (
            <li key={b.t} data-stagger className={`card p-5 ${i === 0 ? "lg:col-span-2" : ""}`}>
              <h3 className="text-lg font-bold">{b.t}</h3>
              <p className="mt-1 text-sm text-muted">{b.d}</p>
            </li>
          ))}
        </ul>
        <h3 className="mt-14 text-2xl font-bold text-heading">Two ways we run it, with support all year</h3>
        <ul className="mt-5 grid gap-4 md:grid-cols-3">
          {deliveryModes.map((m) => (
            <li key={m.t} data-stagger className="rounded-2xl border border-line bg-surface p-5">
              <h4 className="font-bold text-heading">{m.t}</h4>
              <p className="mt-1 text-sm text-muted">{m.d}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/** The four 25-hour modules with their learning outcomes. */
export function LabModules() {
  return (
    <Section id="modules" label="Lab modules" className="scroll-mt-20 bg-panel/50">
      <div className="wrap">
        <SectionHead eyebrow="Modules" title="Four modules. 25 hours each." lede="From first circuits to robots, games and machines. Modules adapt to your school and your students' level." />
        <ol className="mt-10 grid gap-4 md:grid-cols-2">
          {labModules.map((m, i) => (
            <li key={m.t} data-stagger className="card flex flex-col p-6">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-xl font-bold"><span className="text-link">0{i + 1}</span> {m.t}</h3>
                <span className="shrink-0 rounded-full bg-panel px-3 py-1 text-xs font-bold text-heading">{m.hours} hours</span>
              </div>
              <p className="mt-2 text-sm text-muted">{m.d}</p>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${m.t}: learning outcomes`}>
                {m.outcomes.map((o) => <li key={o} className="rounded-full border border-line px-3 py-1 text-xs font-semibold text-heading">{o}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

/** How a class runs: the classroom method and the 70-minute session. */
export function ClassroomWay() {
  const total = sessionPlan.reduce((n, s) => n + s.min, 0);
  return (
    <Section id="classroom" label="How a class runs" className="scroll-mt-20">
      <div className="wrap grid gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <SectionHead eyebrow="In the classroom" title="Students lead. Teachers guide." lede="Teams, rewards and real problems keep every student building." />
          <ul className="mt-8 grid gap-3">
            {classroomWay.map((c) => (
              <li key={c.t} data-stagger className="rounded-2xl border border-line bg-surface p-4">
                <h3 className="font-bold text-heading">{c.t}</h3>
                <p className="text-sm text-muted">{c.d}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-2xl font-bold text-heading">One session, {total} minutes</h3>
          <p className="mt-1 text-sm text-muted">Two periods, or 1 hour 10 minutes, per activity.</p>
          <ol className="mt-6 grid gap-2" aria-label="Session plan">
            {sessionPlan.map((s) => (
              <li key={s.t} className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-3">
                <span className="grid h-12 w-14 flex-none place-items-center rounded-xl bg-panel text-sm font-extrabold text-heading">{s.min}<span className="sr-only"> minutes</span><span aria-hidden className="ml-0.5 text-[0.65rem] font-bold">min</span></span>
                <div><p className="font-bold text-heading">{s.t}</p><p className="text-sm text-muted">{s.d}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}

/** What the room needs, and who supports the school. */
export function LabRoomAndTeam() {
  return (
    <Section id="room" label="Room and support team" className="scroll-mt-20 bg-panel/50">
      <div className="wrap grid gap-12 lg:grid-cols-2">
        <div>
          <SectionHead eyebrow="Room checklist" title="What your lab room needs." lede={<>{labRoom.area}, for {labRoom.capacity}.</>} />
          <div className="mt-8 overflow-hidden rounded-2xl border border-line bg-surface">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Lab room infrastructure</caption>
              <thead className="bg-panel text-heading"><tr><th scope="col" className="px-4 py-3 font-bold">Item</th><th scope="col" className="px-4 py-3 font-bold">Quantity</th></tr></thead>
              <tbody>
                {labRoom.items.map(([item, qty]) => (
                  <tr key={item} className="border-t border-line"><td className="px-4 py-2.5">{item}</td><td className="px-4 py-2.5 font-semibold text-heading">{qty}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-muted">Needs can change with your space. We confirm everything with you in person. <Link className="text-link underline" href="/21c-lab/planner">Plan your lab</Link>.</p>
        </div>
        <div>
          <SectionHead eyebrow="Your support team" title="A team behind every lab." lede="We are available round the clock, and an in-house team guides your teachers through every project." />
          <ol className="mt-8 grid gap-3" aria-label="Support team structure">
            {[supportTeam.top, supportTeam.spoc, supportTeam.lead].map((r) => (
              <li key={r.t} className="rounded-2xl border border-line bg-surface p-4 text-center">
                <p className="font-bold text-heading">{r.t}</p>
                <p className="text-sm text-muted">{r.d}</p>
              </li>
            ))}
            <li>
              <ul className="grid gap-3 sm:grid-cols-3">
                {supportTeam.roles.map((r) => (
                  <li key={r.t} className="rounded-2xl border border-line bg-surface p-4">
                    <p className="font-bold text-heading">{r.t}</p>
                    <ul className="mt-1 list-disc pl-4 text-sm text-muted">{r.d.map((x) => <li key={x}>{x}</li>)}</ul>
                  </li>
                ))}
              </ul>
            </li>
          </ol>
        </div>
      </div>
    </Section>
  );
}

/** The three plans, without prices. */
export function LabPlans() {
  return (
    <Section id="plans" label="Plans" className="scroll-mt-20">
      <div className="wrap">
        <SectionHead eyebrow="Investment in innovation" title="Three plans. Pick your depth." lede="Priced per student. We share a proposal for your school after a short call." />
        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {labPlans.map((p, i) => (
            <li key={p.t} data-stagger className={`card flex flex-col p-6 ${i === 1 ? "ring-2 ring-[var(--btn)]" : ""}`}>
              <p className="eyebrow">{i === 1 ? "Recommended" : `Plan ${i + 1}`}</p>
              <h3 className="mt-2 text-2xl font-bold">{p.t}</h3>
              <p className="mt-2 flex-1 text-sm text-muted">{p.d}</p>
              <a href="#demo" className={`btn mt-5 ${i === 1 ? "btn-primary" : "btn-ghost"}`}>Get a proposal</a>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

/** Teaser for the ASHAER Science Box page. */
export function AshaerTeaser({ className = "" }: { className?: string }) {
  const picks = ["class-1", "class-5", "class-8"].map((id) => ashaerGrades.find((g) => g.id === id)!).filter(Boolean);
  return (
    <Section id="ashaer" label="ASHAER Science Box" className={`scroll-mt-20 ${className}`}>
      <div className="wrap grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <SectionHead eyebrow="ASHAER Science Box · KG to Class 10" title={<>Science your students <span className="grad-text">build.</span></>}
            lede={`${ashaerTotal} hands-on experiments, 12 for every class from Kindergarten to Class 10, each tied to a science concept.`} />
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/ashaer-box" className="btn btn-primary">See every experiment <span aria-hidden>→</span></Link>
            <Link href="/ashaer-box#demo" className="btn btn-ghost">Bring ASHAER to your school</Link>
          </div>
        </div>
        <ul className="grid gap-3 sm:grid-cols-3" aria-label="Sample experiments">
          {picks.map((g) => (
            <li key={g.id} data-stagger className="card p-5">
              <p className="eyebrow">{g.label}</p>
              <ul className="mt-3 grid gap-2 text-sm">
                {g.experiments.slice(0, 4).map((x) => <li key={x.name}><span className="font-bold text-heading">{x.name}</span><br /><span className="text-muted">{x.learn}</span></li>)}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
