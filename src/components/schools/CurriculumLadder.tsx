import Link from "next/link";
import { programmes, worlds } from "@/content/site";

type Band = { classes: string; programme: string; worlds: string[] };

const worldByName = (n: string) => worlds.find((w) => w.name === n || (n === "Space" && w.id === "space"));
const ages = (b: Band) => {
  const [a, z] = b.classes.split("–").map(Number);
  return z ? `Ages ${a + 5}–${z + 5}` : `Age ${a + 5}`;
};

/**
 * Class 1 to 12 as a staircase: each step names the classes, the Ashaer level and the worlds,
 * and marks the worlds that are new at that step, so a school sees the climb at a glance.
 */
export function CurriculumLadder({ bands }: { bands: Band[] }) {
  const lifts = ["md:mb-0", "md:mb-6", "md:mb-12", "md:mb-[4.5rem]", "md:mb-24"];
  return (
    <ol className="mt-10 grid gap-4 md:grid-cols-5 md:items-end" aria-label="Curriculum ladder, Class 1 to Class 12">
      {bands.map((b, i) => {
        const prog = programmes.find((p) => p.name === b.programme);
        const before = new Set(i ? bands[i - 1].worlds : []);
        const isNew = (w: string) => i > 0 && !before.has(w);
        return (
          <li key={b.classes} data-stagger className={`relative flex flex-col rounded-2xl border border-line bg-surface p-5 shadow-[var(--shadow-soft)] ${lifts[i] ?? "md:mb-24"}`}>
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Step {i + 1}</span>
              <span className="text-xs text-muted">{ages(b)}</span>
            </div>
            <p className="mt-2 text-3xl font-bold leading-none text-heading">Class {b.classes}</p>
            <h3 className="mt-3 text-lg font-bold text-heading">
              {prog ? <Link className="hover:underline" href={`/programs/${prog.slug}`}>{b.programme}</Link> : b.programme}
            </h3>
            {prog && <p className="mt-1 text-sm text-muted">{prog.outcome}</p>}
            <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`Worlds at step ${i + 1}`}>
              {b.worlds.map((w) => {
                const wd = worldByName(w);
                return (
                  <li key={w} className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ${isNew(w) ? "border-[var(--color-brand)] text-heading" : "border-line text-muted"}`}>
                    <span aria-hidden className="size-2 rounded-full" style={{ background: wd?.accent ?? "currentColor" }} />
                    {w}
                    {isNew(w) && <span className="font-semibold text-link">· new</span>}
                  </li>
                );
              })}
            </ul>
          </li>
        );
      })}
    </ol>
  );
}
