import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { audiences, audience } from "@/content/audiences";
import { photo } from "@/content/photos";
import { RealPhoto } from "@/components/RealPhoto";
import { PhotoGallery } from "@/components/PhotoGallery";
import { Section, SectionHead } from "@/components/Section";
import { JsonLd, breadcrumbLd, faqLd } from "@/lib/jsonld";
import { SITE, OG_IMAGES } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return audiences.map((a) => ({ audience: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ audience: string }> }): Promise<Metadata> {
  const a = audience((await params).audience);
  if (!a) return {};
  const ph = photo(a.hero);
  const title = a.seoTitle;
  return {
    title,
    description: a.description,
    alternates: { canonical: `/work-with-us/${a.slug}` },
    openGraph: { type: "website", url: `/work-with-us/${a.slug}`, title, description: a.description, images: ph ? [{ url: `${ph.src}.webp`, width: Math.min(1600, ph.width), alt: ph.alt }] : OG_IMAGES },
  };
}

export default async function AudiencePage({ params }: { params: Promise<{ audience: string }> }) {
  const a = audience((await params).audience);
  if (!a) notFound();
  const hero = photo(a.hero);
  const others = audiences.filter((x) => x.slug !== a.slug);
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Who we work with", path: "/work-with-us" }, { name: a.label, path: `/work-with-us/${a.slug}` }])} />
      <JsonLd data={faqLd(a.faqs)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: `Robokalam for ${a.label}`,
          description: a.description,
          url: `${SITE.url}/work-with-us/${a.slug}`,
          provider: { "@type": "Organization", name: "Robokalam Technologies", url: SITE.url },
          areaServed: [{ "@type": "State", name: "Telangana" }, { "@type": "Country", name: "India" }],
          hasOfferCatalog: { "@type": "OfferCatalog", name: "Programmes", itemListElement: a.programmes.map((p) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: p.title, description: p.body } })) },
        }}
      />

      {/* Hero: words left, a real photo right */}
      <section className="relative overflow-hidden pb-14 pt-12 sm:pb-20 sm:pt-16" style={{ viewTransitionName: "door-hero" }}>
        <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(50% 70% at 85% 0%, rgba(107,191,186,.16), transparent 70%)" }} />
        <div className="wrap relative grid items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <nav aria-label="Breadcrumb" className="text-sm text-muted">
              <Link href="/work-with-us" className="hover:underline">Who we work with</Link> <span aria-hidden>/</span> <span>{a.label}</span>
            </nav>
            <p className="eyebrow mt-5">{a.eyebrow}</p>
            <h1 className="display-xl mt-4 max-w-3xl">{a.title} <span className="grad-text">{a.accent}</span></h1>
            <p className="lede mt-5 max-w-2xl">{a.lede}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href={a.cta.primary.href} className="btn btn-primary" data-magnetic>{a.cta.primary.label} <span aria-hidden>→</span></Link>
              <a href="#programmes" className="btn btn-ghost">See the programmes</a>
            </div>
          </div>
          {hero && (
            <figure className="relative">
              <div aria-hidden className="absolute -inset-3 -z-10 rotate-2 rounded-[2rem] bg-gradient-to-br from-[#0B6FD6]/25 to-[#14B8A6]/10" />
              <RealPhoto ph={hero} priority sizes="(min-width: 1024px) 44vw, 92vw" className="aspect-[4/3] w-full rounded-[1.75rem] border border-line object-cover shadow-xl" />
              <figcaption className="mt-3 text-sm text-muted">{hero.caption}</figcaption>
            </figure>
          )}
        </div>
      </section>

      <Section id="programmes" label="Programmes" className="scroll-mt-20 bg-panel/50">
        <div className="wrap">
          <SectionHead eyebrow="What we run" title={`Programmes for ${a.label.toLowerCase()}.`} />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {a.programmes.map((p, i) => (
              <li key={p.title} data-stagger className="flex">
                <div className="card flex w-full flex-col p-6">
                  <span aria-hidden className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-[#0B6FD6] to-[#14B8A6] text-sm font-bold text-white">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-4 text-lg font-bold text-heading">{p.title}</h3>
                  <p className="mt-2 text-muted">{p.body}</p>
                  {p.href && <Link href={p.href} className="mt-auto pt-4 font-semibold text-link">Learn more →</Link>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section label="How it works">
        <div className="wrap grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <SectionHead eyebrow="How it works" title="Four steps, one team." />
            <ol className="mt-10 grid gap-5 sm:grid-cols-2">
              {a.steps.map((s, i) => (
                <li key={s.title} data-stagger className="relative rounded-2xl border border-line bg-surface/70 p-6">
                  <p className="text-sm font-bold uppercase tracking-wider text-link">Step {i + 1}</p>
                  <h3 className="mt-1 text-xl font-bold text-heading">{s.title}</h3>
                  <p className="mt-2 text-muted">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="self-start rounded-3xl bg-[#012f7b] p-8 text-white shadow-xl">
            <p className="eyebrow !text-[#FFC21A]">What you get</p>
            <ul className="mt-5 grid gap-4">
              {a.gets.map((g) => (
                <li key={g} className="flex gap-3"><span aria-hidden className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#FFC21A] text-xs font-bold text-[#012f7b]">✓</span><span>{g}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <PhotoGallery eyebrow="From the field" title="What it looks like." lede="Photos of children appear only with their parents' written consent." ids={a.gallery} />

      <Section label="Questions" className="bg-panel/50">
        <div className="wrap max-w-3xl">
          <SectionHead eyebrow="Questions" title="Asked often." />
          <div className="mt-8 grid gap-3">
            {a.faqs.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-line bg-white p-5">
                <summary className="cursor-pointer list-none text-lg font-semibold text-heading">{f.q}<span aria-hidden className="float-right transition group-open:rotate-45">+</span></summary>
                <p className="mt-3 text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>

      <section className="pb-16 pt-4">
        <div className="wrap">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#012f7b] via-[#2B6A8A] to-[#14B8A6] px-8 py-12 text-white sm:px-14">
            <h2 className="display-md max-w-2xl text-white">{a.cta.title}</h2>
            <p className="mt-3 max-w-2xl text-white/85">{a.cta.body}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href={a.cta.primary.href} className="btn bg-[#FFC21A] text-[#012f7b] hover:brightness-105">{a.cta.primary.label} <span aria-hidden>→</span></Link>
              {a.cta.secondary && <Link href={a.cta.secondary.href} className="btn border border-white/50 text-white hover:bg-white/10">{a.cta.secondary.label}</Link>}
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20" aria-labelledby="others-h">
        <div className="wrap">
          <h2 id="others-h" className="text-xl font-bold text-heading">We also work with</h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {others.map((o) => <li key={o.slug}><Link href={`/work-with-us/${o.slug}`} className="inline-flex min-h-11 items-center rounded-full border border-line bg-white px-4 font-semibold text-heading hover:border-[#0B6FD6]">{o.label}</Link></li>)}
          </ul>
        </div>
      </section>
    </>
  );
}
