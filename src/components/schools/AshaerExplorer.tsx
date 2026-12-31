"use client";
import { useRef, useState } from "react";
import type { Grade } from "@/content/ashaer";

/**
 * Class-wise ASHAER experiment list as accessible tabs. Every class's list is
 * in the server HTML (inactive panels are hidden), so search engines and
 * no-JS visitors still get all of it.
 */
export function AshaerExplorer({ grades, initial = "class-1" }: { grades: Grade[]; initial?: string }) {
  const [active, setActive] = useState(initial);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = grades.length;
    const to = e.key === "ArrowRight" ? (i + 1) % n : e.key === "ArrowLeft" ? (i - 1 + n) % n : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : -1;
    if (to < 0) return;
    e.preventDefault();
    setActive(grades[to].id);
    tabs.current[to]?.focus();
  };
  return (
    <div>
      <div role="tablist" aria-label="Choose a class" className="ash-tabs">
        {grades.map((g, i) => {
          const on = g.id === active;
          return (
            <button key={g.id} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={`ash-tab-${g.id}`} aria-selected={on} aria-controls={`ash-panel-${g.id}`} tabIndex={on ? 0 : -1}
              className="ash-tab" onClick={() => setActive(g.id)} onKeyDown={(e) => onKey(e, i)}>
              {g.short}
            </button>
          );
        })}
      </div>
      {grades.map((g) => (
        <div key={g.id} role="tabpanel" id={`ash-panel-${g.id}`} aria-labelledby={`ash-tab-${g.id}`} hidden={g.id !== active} tabIndex={0} className="mt-6 focus:outline-none">
          <h3 className="text-xl font-bold text-heading">{g.label} · {g.experiments.length} experiments</h3>
          <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {g.experiments.map((x, i) => (
              <li key={x.name} className="ash-card">
                <span className="ash-num" aria-hidden>{i + 1}</span>
                <div>
                  <p className="font-bold text-heading">{x.name}</p>
                  <p className="mt-0.5 text-sm text-muted">{x.learn}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}
