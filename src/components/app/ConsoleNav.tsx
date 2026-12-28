"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import { PopMenu } from "@/components/PopMenu";
import { Icon } from "@/components/app/Icon";
import { CONSOLES, navItemFor, type ConsoleKind } from "@/lib/kalamites/nav";

export type Counts = Partial<Record<string, number>>;

/** One accent per menu group, in order: orange, electric blue, purple, turquoise, green, gold. */
export const ACCENTS = ["k-orange", "k-blue", "k-purple", "k-teal", "k-green", "k-gold"] as const;

function Count({ n }: { n?: number }) {
  if (!n) return null;
  return <span className="k-count ml-auto" aria-label={`${n} waiting`}>{n > 99 ? "99+" : n}</span>;
}

/** The grouped list of pages, with a quick filter. Used in the sidebar and in the phone menu. */
function Sections({ kind, counts, filter = "", dense = false }: { kind: ConsoleKind; counts: Counts; filter?: string; dense?: boolean }) {
  const path = usePathname();
  const active = navItemFor(kind, path)?.href;
  const f = filter.trim().toLowerCase();
  const sections = CONSOLES[kind].sections;
  const match = (label: string, hint: string, title: string) => !f || `${label} ${hint} ${title}`.toLowerCase().includes(f);
  return (
    <div className={`grid min-w-0 grid-cols-[minmax(0,1fr)] ${dense ? "gap-3" : "gap-4"}`}>
      {sections.map((s, si) => {
        const items = s.items.filter((i) => match(i.label, i.hint, s.title));
        if (!items.length) return null;
        return (
          <div key={s.id} className={`min-w-0 ${ACCENTS[si % ACCENTS.length]}`}>
            <h2 className="k-nav-title px-3">{s.title}</h2>
            <ul className="mt-1 grid grid-cols-[minmax(0,1fr)] gap-0.5">
              {items.map((i) => {
                const on = i.href === active;
                return (
                  <li key={i.href}>
                    <Link href={i.href} title={i.hint} aria-current={on ? "page" : undefined} data-on={on || undefined}
                      className={`k-nav-link ${dense ? "py-1.5" : "py-2"}`}>
                      <span className="k-nav-icon"><Icon name={i.icon} className="h-4 w-4" /></span>
                      <span className="min-w-0"><span className="block">{i.label}</span><span aria-hidden className="block truncate text-[11px] font-normal leading-4 text-muted">{i.hint}</span></span>
                      <Count n={counts[i.key]} />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
      {f && !sections.some((s) => s.items.some((i) => match(i.label, i.hint, s.title))) && <p className="px-3 text-sm text-muted">No page matches “{filter}”.</p>}
    </div>
  );
}

function Filter({ kind, value, onChange, id }: { kind: ConsoleKind; value: string; onChange: (v: string) => void; id: string }) {
  return (
    <div className="relative px-1">
      <label htmlFor={id} className="sr-only">{CONSOLES[kind].findLabel}</label>
      <span className="pointer-events-none absolute inset-y-0 left-4 grid place-items-center text-muted"><Icon name="search" className="h-4 w-4" /></span>
      <input id={id} type="search" value={value} onChange={(e) => onChange(e.target.value)} placeholder="Find a page…" autoComplete="off" className="k-search" />
    </div>
  );
}

/** Desktop: a sticky sidebar. */
export function ConsoleSidebar({ kind, counts = {}, footer, who }: { kind: ConsoleKind; counts?: Counts; footer: React.ReactNode; who?: { name: string; detail: string } }) {
  const [filter, setFilter] = useState("");
  const total = useMemo(() => Object.values(counts).reduce<number>((a, b) => a + (b ?? 0), 0), [counts]);
  const c = CONSOLES[kind];
  return (
    <aside className="hidden lg:block" data-console-sidebar={kind} data-ops-sidebar={kind === "ops" || undefined}>
      <nav aria-label={c.navLabel} className="k-sidebar sticky top-24 grid max-h-[calc(100vh-7rem)] grid-cols-[minmax(0,1fr)] gap-3 overflow-y-auto overscroll-contain p-3">
        <div className="flex items-center gap-3 px-2 pt-1">
          <span className="k-logo" aria-hidden><Icon name={kind === "ops" ? "gauge" : "sparkles"} className="h-5 w-5" /></span>
          <div className="min-w-0">
            <p className="font-bold text-heading">{c.title}</p>
            <p className="truncate text-xs text-muted">{who ? who.detail : total ? `${total} item${total === 1 ? "" : "s"} waiting` : "Nothing waiting"}</p>
          </div>
        </div>
        <div className="border-b border-line px-2 pb-3 text-sm">{footer}</div>
        <Filter kind={kind} id={`${kind}-find`} value={filter} onChange={setFilter} />
        <Sections kind={kind} counts={counts} filter={filter} dense />
      </nav>
    </aside>
  );
}

/** Phones and tablets: one menu button with the same groups, and where you are. */
export function ConsoleMobileBar({ kind, counts = {}, footer }: { kind: ConsoleKind; counts?: Counts; footer: React.ReactNode }) {
  const here = navItemFor(kind, usePathname());
  const [filter, setFilter] = useState("");
  const total = Object.values(counts).reduce<number>((a, b) => a + (b ?? 0), 0);
  const c = CONSOLES[kind];
  return (
    <div className="k-mobilebar lg:hidden" data-console-mobile={kind} data-ops-mobile={kind === "ops" || undefined}>
      <div className="wrap flex items-center gap-3 py-2.5">
        <PopMenu className="relative" label={c.menuLabel} summaryClassName="k-menu-btn"
          summary={<><Icon name="menu" className="h-4 w-4" /> {c.menuLabel}{total ? <span className="k-count">{total}</span> : null}</>}>
          <div className="k-sidebar absolute left-0 z-40 mt-2 grid max-h-[70vh] grid-cols-[minmax(0,1fr)] w-[min(22rem,calc(100vw-2rem))] gap-3 overflow-y-auto p-3 shadow-2xl">
            <Filter kind={kind} id={`${kind}-find-m`} value={filter} onChange={setFilter} />
            <nav aria-label={c.navLabel}><Sections kind={kind} counts={counts} filter={filter} /></nav>
            <div className="grid gap-3 border-t border-line px-3 pt-3">{footer}</div>
          </div>
        </PopMenu>
        {here && <p className="min-w-0 truncate text-sm text-muted">{here.section !== here.label && <><span>{here.section}</span> <span aria-hidden>›</span> </>}<span className="font-semibold text-heading">{here.label}</span></p>}
      </div>
    </div>
  );
}

/** "Section › Page" above the page title on desktop, so you always know where you are. */
export function ConsoleCrumb({ kind }: { kind: ConsoleKind }) {
  const here = navItemFor(kind, usePathname());
  const c = CONSOLES[kind];
  if (!here || here.href === c.home) return null;
  return (
    <nav aria-label="Breadcrumb" className="wrap hidden pt-6 text-sm text-muted lg:block">
      <Link href={c.home} className="hover:underline">{c.homeLabel}</Link> <span aria-hidden>›</span> {here.section !== here.label && <>{here.section} <span aria-hidden>›</span> </>}<span className="font-semibold text-heading">{here.label}</span>
    </nav>
  );
}
