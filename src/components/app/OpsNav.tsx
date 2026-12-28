"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import { PopMenu } from "@/components/PopMenu";
import { OPS_SECTIONS, opsItemFor, type OpsCounts } from "@/lib/ops/sections";

function Count({ n }: { n?: number }) {
  if (!n) return null;
  return <span className="ml-auto min-w-6 rounded-full bg-heading px-2 py-0.5 text-center text-[11px] font-bold leading-4 text-surface" aria-label={`${n} waiting`}>{n > 99 ? "99+" : n}</span>;
}

/** The grouped list of Ops pages, with a quick filter. Used in the sidebar and in the phone menu. */
function Sections({ counts, filter = "", dense = false }: { counts: OpsCounts; filter?: string; dense?: boolean }) {
  const path = usePathname();
  const active = opsItemFor(path)?.href;
  const f = filter.trim().toLowerCase();
  return (
    <div className={`grid ${dense ? "gap-3" : "gap-4"}`}>
      {OPS_SECTIONS.map((s) => {
        const items = s.items.filter((i) => !f || `${i.label} ${i.hint} ${s.title}`.toLowerCase().includes(f));
        if (!items.length) return null;
        return (
          <div key={s.id}>
            <h2 className="px-3 text-[11px] font-bold uppercase tracking-wider text-muted">{s.title}</h2>
            <ul className="mt-1 grid gap-0.5">
              {items.map((i) => {
                const on = i.href === active;
                return (
                  <li key={i.href}>
                    <Link href={i.href} title={i.hint} aria-current={on ? "page" : undefined}
                      className={`relative flex items-center gap-2 rounded-xl px-3 ${dense ? "py-1.5" : "py-2"} text-sm transition-colors ${on ? "bg-panel font-semibold text-heading" : "text-fg hover:bg-panel/60 hover:text-heading"}`}>
                      {on && <span aria-hidden className="absolute inset-y-2 left-0 w-1 rounded-full bg-brand" />}
                      <span>{i.label}</span>
                      <Count n={counts[i.key]} />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
      {f && !OPS_SECTIONS.some((s) => s.items.some((i) => `${i.label} ${i.hint} ${s.title}`.toLowerCase().includes(f))) && <p className="px-3 text-sm text-muted">No page matches “{filter}”.</p>}
    </div>
  );
}

function Filter({ value, onChange, id }: { value: string; onChange: (v: string) => void; id: string }) {
  return (
    <div className="px-1">
      <label htmlFor={id} className="sr-only">Find an Ops page</label>
      <input id={id} type="search" value={value} onChange={(e) => onChange(e.target.value)} placeholder="Find a page…" autoComplete="off"
        className="w-full rounded-xl border border-line bg-bg px-3 py-2 text-sm text-heading placeholder:text-muted focus:border-brand focus:outline-none" />
    </div>
  );
}

/** Desktop: a sticky sidebar. */
export function OpsSidebar({ counts, footer }: { counts: OpsCounts; footer: React.ReactNode }) {
  const [filter, setFilter] = useState("");
  const total = useMemo(() => Object.values(counts).reduce((a, b) => a + (b ?? 0), 0), [counts]);
  return (
    <aside className="hidden lg:block" data-ops-sidebar>
      <nav aria-label="Ops console" className="sticky top-24 grid max-h-[calc(100vh-7rem)] gap-3 overflow-y-auto overscroll-contain rounded-2xl border border-line bg-surface p-3">
        <div className="px-3 pt-1">
          <p className="font-bold text-heading">Ops console</p>
          <p className="text-xs text-muted">{total ? `${total} item${total === 1 ? "" : "s"} waiting` : "Nothing waiting"}</p>
        </div>
        <div className="border-b border-line px-3 pb-3 text-sm">{footer}</div>
        <Filter id="ops-find" value={filter} onChange={setFilter} />
        <Sections counts={counts} filter={filter} dense />
      </nav>
    </aside>
  );
}

/** Phones and tablets: one menu button with the same groups, and where you are. */
export function OpsMobileBar({ counts, footer }: { counts: OpsCounts; footer: React.ReactNode }) {
  const path = usePathname();
  const here = opsItemFor(path);
  const [filter, setFilter] = useState("");
  const total = Object.values(counts).reduce((a, b) => a + (b ?? 0), 0);
  return (
    <div className="border-b border-line bg-surface lg:hidden" data-ops-mobile>
      <div className="wrap flex items-center gap-3 py-2.5">
        <PopMenu className="relative" label="Ops menu" summaryClassName="flex cursor-pointer list-none items-center gap-2 rounded-full border border-line bg-bg px-4 py-2 text-sm font-semibold text-heading"
          summary={<><span aria-hidden>☰</span> Ops menu{total ? <span className="rounded-full bg-heading px-2 text-[11px] text-surface">{total}</span> : null}</>}>
          <div className="absolute left-0 z-40 mt-2 grid max-h-[70vh] w-[min(22rem,calc(100vw-2rem))] gap-3 overflow-y-auto rounded-2xl border border-line bg-surface p-3 shadow-xl">
            <Filter id="ops-find-m" value={filter} onChange={setFilter} />
            <nav aria-label="Ops console"><Sections counts={counts} filter={filter} /></nav>
            <div className="grid gap-3 border-t border-line px-3 pt-3">{footer}</div>
          </div>
        </PopMenu>
        {here && <p className="min-w-0 truncate text-sm text-muted">{here.section !== here.label && <><span>{here.section}</span> <span aria-hidden>›</span> </>}<span className="font-semibold text-heading">{here.label}</span></p>}
      </div>
    </div>
  );
}

/** "Section › Page" above the page title on desktop, so you always know where you are. */
export function OpsCrumb() {
  const here = opsItemFor(usePathname());
  if (!here || here.key === "home") return null;
  return (
    <nav aria-label="Breadcrumb" className="wrap hidden pt-6 text-sm text-muted lg:block">
      <Link href="/app/ops" className="hover:underline">Ops</Link> <span aria-hidden>›</span> {here.section !== here.label && <>{here.section} <span aria-hidden>›</span> </>}<span className="font-semibold text-heading">{here.label}</span>
    </nav>
  );
}
