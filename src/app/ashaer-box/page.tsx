import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, StickyCta } from "@/components/PageHero";
import { Section, SectionHead } from "@/components/Section";
import { SchoolDemoForm } from "@/components/forms/LeadForms";
import { AshaerExplorer } from "@/components/schools/AshaerExplorer";
import { Recognition } from "@/components/schools/Recognition";
import { ashaerGrades, ashaerTotal } from "@/content/ashaer";

export const metadata: Metadata = {
  title: "ASHAER Science Box for schools, KG to Class 10",
  description: `ASHAER Science Box by Robokalam: ${ashaerTotal} hands-on science experiments for schools, 12 for every class from Kindergarten to Class 10. See the full class-wise list.`,
  alternates: { canonical: "/ashaer-box" },
};

const why = [
  { t: "Every class covered", d: "Kindergarten to Class 10, twelve experiments a year for each class." },
  { t: "Build, then understand", d: "Each experiment is something students make, tied to the concept it teaches." },
  { t: "Observe and record", d: "Journals for plants, seasons, food and senses grow careful observers." },
  { t: "Fits your timetable", d: "One activity per session of two periods, with discussion and a real-world task." },
];

function BoxArt() {
  return (
    <div className="ash-art">
      <p className="ash-art-title">ASHAER Science Box</p>
      <ul className="ash-art-grid">
        {ashaerGrades.map((g) => (
          <li key={g.id}><span className="ash-art-n">{g.experiments.length}</span><span className="ash-art-g">{g.short}</span></li>
        ))}
      </ul>
      <p className="ash-art-foot">{ashaerTotal} experiments · KG to Class 10</p>
    </div>
  );
}

export default function AshaerPage() {
  return (
    <>
      <PageHero art={<BoxArt />} eyebrow="ASHAER Science Box · for schools, KG to Class 10" tone="leaf"
        title={<>A science lab in a box, <span className="grad-text">for every class.</span></>}
        lede={`${ashaerTotal} hands-on experiments: 12 for every class from Kindergarten to Class 10. Students build, test and explain the science behind what they made.`}>
        <a href="#demo" className="btn btn-primary">Bring ASHAER to your school <span aria-hidden>→</span></a>
        <a href="#experiments" className="btn btn-ghost">See the experiments</a>
      </PageHero>

      <Section label="Why schools choose ASHAER">
        <div className="wrap">
          <SectionHead eyebrow="For schools" title="Hands-on science, class by class." />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {why.map((w) => <li key={w.t} data-stagger className="card p-5"><h3 className="text-lg font-bold">{w.t}</h3><p className="mt-1 text-sm text-muted">{w.d}</p></li>)}
          </ul>
          <p className="mt-6 text-sm text-muted">ASHAER is included in the 21C Lab Innovator and Visionary plans. <Link className="text-link underline" href="/21c-lab#plans">Compare plans</Link>.</p>
        </div>
      </Section>

      <Section id="experiments" label="Class-wise experiments" className="scroll-mt-20 bg-panel/50">
        <div className="wrap">
          <SectionHead eyebrow="Class-wise list" title="Twelve experiments for every class." lede="Pick a class to see what its students build, and what each build teaches." />
          <div className="mt-8"><AshaerExplorer grades={ashaerGrades} /></div>
        </div>
      </Section>

      <Recognition id="ashaer-recognition" />

      <Section id="demo" label="Bring ASHAER to your school" className="scroll-mt-20">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <SectionHead eyebrow="For school leaders" title="Bring ASHAER to your school." lede={<>Tell us your classes and we will share a plan. Want a full lab too? <Link className="text-link underline" href="/21c-lab">See the 21C Lab</Link>.</>} />
          <SchoolDemoForm />
        </div>
      </Section>
      <div className="h-20 md:hidden" />
      <StickyCta href="#demo" label="Bring ASHAER to your school" />
    </>
  );
}
