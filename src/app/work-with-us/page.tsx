import type { Metadata } from "next";
import Link from "next/link";
import { audiences } from "@/content/audiences";
import { photo } from "@/content/photos";
import { RealPhoto } from "@/components/RealPhoto";
import { PhotoGallery } from "@/components/PhotoGallery";
import { Section, SectionHead } from "@/components/Section";
import { JsonLd, breadcrumbLd } from "@/lib/jsonld";
import { SITE, OG_IMAGES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Who we work with: government, CSR, schools, colleges",
  description: "Robokalam works with government, CSR teams, private and government schools, communities and colleges to bring STEM, robotics and AI to students in Telangana.",
  alternates: { canonical: "/work-with-us" },
  openGraph: { type: "website", url: "/work-with-us", title: "Who Robokalam works with", images: OG_IMAGES },
};

export default function WorkWithUs() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Who we work with", path: "/work-with-us" }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Who Robokalam works with",
          itemListElement: audiences.map((a, i) => ({ "@type": "ListItem", position: i + 1, name: `Robokalam for ${a.label}`, url: `${SITE.url}/work-with-us/${a.slug}` })),
        }}
      />
      <section className="relative overflow-hidden pb-10 pt-12 sm:pt-20" style={{ viewTransitionName: "door-hero" }}>
        <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(50% 70% at 80% 0%, rgba(26,176,226,.18), transparent 70%)" }} />
        <div className="wrap relative max-w-5xl">
          <p className="eyebrow">Who we work with</p>
          <h1 className="display-xl mt-4 max-w-4xl">Technology education <span className="grad-text">with every partner</span> it takes.</h1>
          <p className="lede mt-5 max-w-3xl">Governments, CSR teams, schools, communities and colleges: each brings something different, and each gets a programme built for them. Choose yours.</p>
        </div>
      </section>

      <section className="pb-8" aria-label="Partners">
        <div className="wrap">
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {audiences.map((a) => {
              const ph = photo(a.hero);
              return (
                <li key={a.slug} data-stagger className="flex">
                  <Link href={`/work-with-us/${a.slug}`} className="group card flex w-full flex-col overflow-hidden p-0 transition hover:-translate-y-1 hover:shadow-xl">
                    {ph && (
                      <div className="aspect-[16/10] overflow-hidden">
                        <RealPhoto ph={ph} sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                      </div>
                    )}
                    <div className="flex flex-1 flex-col p-6">
                      <p className="eyebrow !text-xs">{a.eyebrow.replace(/^For /, "")}</p>
                      <h2 className="mt-2 text-2xl font-bold text-heading">{a.label}</h2>
                      <p className="mt-2 text-muted">{a.tile}</p>
                      <span className="mt-auto pt-5 font-semibold text-link">Robokalam for {a.label.toLowerCase()} <span aria-hidden className="inline-block transition group-hover:translate-x-1">→</span></span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <Section label="How we partner">
        <div className="wrap">
          <SectionHead eyebrow="How we partner" title="Same promise, whoever you are." />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { t: "Built for you", d: "A plan around your students, your timeline and the outcome you need." },
              { t: "Delivered by us", d: "Trained Robokalam staff and vetted Kalamites, kits included." },
              { t: "Safe by design", d: "Child-safety rules in every session; children's photos only with consent." },
              { t: "Reported honestly", d: "Attendance, projects and certificates, and no number we cannot prove." },
            ].map((x) => <li key={x.t} data-stagger className="card p-6"><h3 className="text-lg font-bold text-heading">{x.t}</h3><p className="mt-2 text-muted">{x.d}</p></li>)}
          </ul>
        </div>
      </Section>

      <PhotoGallery eyebrow="From the field" title="Labs, colleges and community." lede="Photos of children appear only with their parents' written consent." ids={["ece-mou-signing", "cse-aiml-lab-mentoring", "digital-skills-session-hanamkonda", "warangal-open-mic", "ece-session-auditorium", "robotics-zone", "cse-aiml-session", "tgic-innovation-panchayat", "eee-industrial-training", "space-zone"]} />

      <section className="pb-20">
        <div className="wrap flex flex-wrap items-center gap-3">
          <Link href="/contact" className="btn btn-primary">Talk to our team <span aria-hidden>→</span></Link>
          <Link href="/gallery" className="btn btn-ghost">See the gallery</Link>
          <Link href="/impact" className="btn btn-ghost">How we measure impact</Link>
        </div>
      </section>
    </>
  );
}
