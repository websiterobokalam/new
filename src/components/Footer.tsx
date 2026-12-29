import Link from "next/link";
import { Wordmark } from "./Logo";
import { SITE } from "@/lib/site";
import { CONTACT, EXTERNAL, SOCIAL, PEOPLE } from "@/content/company";
import { SmartLink } from "./SmartLink";
import { ThemeToggle } from "./ThemeToggle";
import { CookieSettingsLink } from "./Analytics";
import { FooterFriends } from "./FooterFriends";
import { audiences } from "@/content/audiences";
import { IconArrow, IconClock, IconGlobe, IconHQ, IconMail, IconPhone, IconPin, SOCIAL_ICONS } from "./FooterIcons";

/** Franchise partners named by Robokalam (27 December 2026). */
const FRANCHISES: { name: string; href?: string }[] = [
  { name: "Robokalam CO" },
  { name: "Robokalam Technologies – Warangal", href: "/locations/warangal" },
];

const OFFICE_ICON: Record<string, (p: { className?: string }) => React.ReactElement> = { Hyderabad: IconHQ, Coimbatore: IconPin, Essen: IconGlobe };

const cols = [
  { title: "Learn", links: [["/learn", "Find a course"], ["/programs", "Ashaer tracks"], ["/bootcamps", "Bootcamps"], ["/internships", "Internships"], ["/kits", "ASHAER Box"], [EXTERNAL.learn.href, "Learning portal"], [EXTERNAL.shop.href, "Shop"]] },
  { title: "Schools", links: [["/21c-lab", "21C STEM & AI Lab"], ["/ashaer-box", "ASHAER Science Box"], ["/21c-lab/planner", "Lab Planner"], ["/impact", "Impact"], ["/partners", "Partners"], [EXTERNAL.school.href, "School portal"]] },
  { title: "Who we work with", links: [["/work-with-us", "All partners"], ...audiences.map((a) => [`/work-with-us/${a.slug}`, a.label] as [string, string])] },
  { title: "Kalamites", links: [["/kalamites", "Kalamites"], ["/kalamites/apply", "Apply"], ["/kalamites/earnings", "How pay works"], ["/kalamites/safety", "Rules for teaching children"], ["/campus-ambassadors", "Campus Ambassadors"]] },
  { title: "Robokalam", links: [["/about", "About"], ["/blog", "Blog"], ["/newsletter", "Newsletter"], ["/events", "Events"], ["/gallery", "Gallery"], ["/careers", "We're hiring"], ["/studio", "Studio"], ["/validate", "Validate a certificate"], ["/contact", "Contact"], ["/faq", "FAQ"]] },
  { title: "Trust", links: [["/child-safety", "Child safety"], ["/one-to-one", "One-to-one classes"], ["/privacy", "Privacy"], ["/terms", "Terms"], ["/refunds", "Refunds"], ["/kalamite-terms", "Kalamite terms"]] },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-night text-[#C5D6D3]" data-noprint>
      <div className="wrap pb-12 pt-16">
        {/* The Kalam Line ends with the name: bold letters that spring in, a rolling colour wave, and a spark. */}
        <div data-power>
          <p className="rk-sign" role="img" aria-label="Robokalam">
            {"ROBOKALAM".split("").map((ch, i) => (
              <span key={i} aria-hidden className="rk-letter" style={{ ["--i" as string]: i }}>{ch}</span>
            ))}
          </p>
          <div aria-hidden className="rk-fuse"><span className="rk-spark" /></div>
        </div>
      </div>
      <div className="footer-ground">
        {/* Kiko on the left, the Robokalam mascot on the right: eyes follow the pointer, tap to say hi. */}
        <FooterFriends />
        <div className="wrap relative pb-40 pt-14 md:pb-56">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-6">
          <div className="col-span-2 flex flex-wrap items-center gap-x-8 gap-y-3 border-b border-white/15 pb-8 sm:col-span-3 lg:col-span-6">
            <span className="rounded-xl bg-white px-3 py-2"><Wordmark /></span>
            <p className="max-w-md text-sm leading-relaxed text-[#F0E9DC]">{SITE.positioning}</p>
          </div>
          {cols.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h2>{c.title}</h2>
              <ul className="mt-3 grid gap-2">
                {c.links.map(([href, label]) => (
                  <li key={href}><SmartLink href={href} className="text-sm">{label}</SmartLink></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <section aria-labelledby="footer-visit" className="mt-12 border-t border-white/15 pt-10">
          <h2 id="footer-visit">Visit us</h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-3">
            {CONTACT.offices.map((o) => {
              const Icon = OFFICE_ICON[o.city] ?? IconPin;
              return (
                <li key={o.city} className="footer-card">
                  <span className="footer-card-icon"><Icon className="h-6 w-6" /></span>
                  <div className="min-w-0">
                    <p className="flex flex-wrap items-center gap-2 font-semibold text-white">
                      {o.city}
                      {"main" in o && o.main ? <span className="footer-badge">Head office</span> : null}
                      {o.city === "Essen" ? <span className="footer-badge">International</span> : null}
                    </p>
                    <address className="mt-1 text-sm not-italic leading-relaxed text-[#C5D6D3]">{o.line}</address>
                    <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.line)}`} target="_blank" rel="noopener noreferrer" className="footer-maplink">
                      Open in Maps <IconArrow className="h-3.5 w-3.5" /><span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
            <span className="font-semibold text-white">Franchises</span>
            {FRANCHISES.map((f) => (
              <span key={f.name} className="footer-franchise">
                <IconPin className="h-4 w-4 text-[#FFC21A]" />
                {f.href ? <Link href={f.href}>{f.name}</Link> : f.name}
              </span>
            ))}
            <Link href="/locations" className="ml-auto text-[#EDD9A3]">All locations</Link>
          </div>
        </section>
        <div className="mt-10 grid gap-8 border-t border-white/15 pt-8 md:grid-cols-2">
          <div>
            <h2>Get in touch</h2>
            <ul className="mt-4 grid gap-3 text-sm">
              {CONTACT.phones.map((p) => (
                <li key={p.tel}><a href={`tel:${p.tel}`} className="footer-contact"><span className="footer-contact-icon"><IconPhone className="h-4 w-4" /></span>{p.label}</a></li>
              ))}
              <li><a href={`mailto:${CONTACT.email}`} className="footer-contact"><span className="footer-contact-icon"><IconMail className="h-4 w-4" /></span>{CONTACT.email}</a></li>
              <li className="footer-contact text-[#C5D6D3]"><span className="footer-contact-icon"><IconClock className="h-4 w-4" /></span>{CONTACT.hours}</li>
            </ul>
          </div>
          <nav aria-label="Follow Robokalam">
            <h2>Follow us</h2>
            <ul className="mt-4 flex flex-wrap gap-3">
              {SOCIAL.map((x) => {
                const Icon = SOCIAL_ICONS[x.name];
                return (
                  <li key={x.name}>
                    <a href={x.href} target="_blank" rel="noopener noreferrer" className="footer-social" aria-label={`Robokalam on ${x.name} (opens in a new tab)`} title={x.name}>
                      {Icon ? <Icon className="h-5 w-5" /> : x.name}
                    </a>
                  </li>
                );
              })}
            </ul>
            <p className="mt-4 text-sm text-[#C5D6D3]">Stories from our labs, classes and events.</p>
          </nav>
        </div>
        </div>
      </div>
      <div className="footer-legal">
        <div className="wrap flex flex-col gap-2 py-5 text-xs sm:flex-row sm:justify-between">
          <div className="flex flex-wrap items-center gap-4"><p>© {new Date().getFullYear()} {SITE.legalName}</p><ThemeToggle /><CookieSettingsLink className="underline hover:no-underline" /></div>
          <p>
            Safeguarding Lead: <a href={`mailto:${PEOPLE.safeguardingLead.email}`} className="hover:underline">{PEOPLE.safeguardingLead.named ? PEOPLE.safeguardingLead.name : PEOPLE.safeguardingLead.email}</a>
            {" · "}Grievance Officer: <a href={`mailto:${PEOPLE.grievanceOfficer.email}`} className="hover:underline">{PEOPLE.grievanceOfficer.named ? PEOPLE.grievanceOfficer.name : PEOPLE.grievanceOfficer.email}</a>
            {" · "}<Link href="/child-safety#report" className="hover:underline">Report a concern</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
