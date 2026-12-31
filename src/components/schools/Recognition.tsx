import { approvedClaim } from "@/lib/claims";
import { awards, alumniUniversities, alumniCompanies, type Mark } from "@/content/recognition";

/**
 * "Awarded and certified by" and "Alumni of" logo walls. Each wall renders
 * only while its claim is approved in the Claims Register.
 */
function Tile({ m, big = false }: { m: Mark; big?: boolean }) {
  return (
    <li data-stagger className="rec-tile">
      <div className={`rec-logos ${big ? "rec-logos-big" : ""}`}>
        {m.logos.map((l, i) => (
          <img key={l.src} src={l.src} width={l.width} height={l.height} alt={i === 0 ? m.name : ""} decoding="async" />
        ))}
      </div>
      <p className="rec-caption">{m.caption}</p>
    </li>
  );
}

/** Headings for each part: "all" (both walls together), or one wall on its own (the home page splits them). */
const HEAD = {
  all: { eyebrow: "Why schools trust Robokalam", title: "Recognised. Certified. Built by global alumni.", lede: "The awards we have earned, and the universities and companies our team comes from." },
  awards: { eyebrow: "Why schools trust Robokalam", title: "Recognised. Certified.", lede: "The awards and certifications Robokalam has earned." },
  alumni: { eyebrow: "The team behind Robokalam", title: "Built by global alumni.", lede: "The universities and companies our team comes from." },
} as const;

export function Recognition({ id = "recognition", className = "", part = "all" }: { id?: string; className?: string; part?: keyof typeof HEAD }) {
  const showAwards = part !== "alumni" && !!approvedClaim("company.recognition");
  const showAlumni = part !== "awards" && !!approvedClaim("company.alumni-global");
  if (!showAwards && !showAlumni) return null;
  const head = HEAD[part];
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`rec-band relative py-16 sm:py-20 ${className}`}>
      <div className="wrap">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">{head.eyebrow}</p>
          <h2 id={`${id}-title`} className="display-lg mt-3">{head.title}</h2>
          <p className="k-hint mt-3 text-muted">{head.lede}</p>
        </div>

        {showAwards && (
          <div className="mt-10">
            <h3 className="rec-label"><span>Awarded and certified by</span></h3>
            <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 sm:gap-4" aria-label="Awards and certifications">
              {awards.map((m) => <Tile key={m.id} m={m} />)}
            </ul>
          </div>
        )}

        {showAlumni && (
          <div className={showAwards ? "mt-12" : "mt-10"}>
            <h3 className="rec-label"><span>Learn from alumni of global organisations</span></h3>
            <div className="mt-5 grid gap-4 lg:grid-cols-[3fr_2fr]">
              <div>
                <p className="rec-group">Universities</p>
                <ul className="mt-2 grid gap-3 sm:grid-cols-3 sm:gap-4" aria-label="Universities our team studied at">
                  {alumniUniversities.map((m) => <Tile key={m.id} m={m} big />)}
                </ul>
              </div>
              <div>
                <p className="rec-group">Global companies</p>
                <ul className="mt-2 grid gap-3 sm:grid-cols-2 sm:gap-4" aria-label="Companies our team worked at">
                  {alumniCompanies.map((m) => <Tile key={m.id} m={m} big />)}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
