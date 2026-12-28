"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/app/Icon";
import { TOURS } from "@/lib/kalamites/tour";
import type { ConsoleKind } from "@/lib/kalamites/nav";

const KEY = (kind: ConsoleKind) => `rk-tour-${kind}-v1`;
const OPEN = "rk-tour-open";

/** "Take the tour" button: reopens the guided tour at any time. */
export function TourButton({ className = "" }: { className?: string }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN))} className={`inline-flex items-center gap-1.5 text-sm font-semibold text-link underline underline-offset-4 ${className}`}>
      <Icon name="play" className="h-4 w-4" /> Take the tour
    </button>
  );
}

/**
 * A short, skippable walkthrough of the console for first-time users.
 * Opens by itself on the first visit (unless `auto` is off), then only from "Take the tour".
 */
export function GuidedTour({ kind, auto }: { kind: ConsoleKind; auto: boolean }) {
  const steps = TOURS[kind];
  const [open, setOpen] = useState(false);
  const [i, setI] = useState(0);
  const panel = useRef<HTMLDivElement>(null);
  const back = useRef<HTMLElement | null>(null);

  const start = useCallback(() => { back.current = document.activeElement as HTMLElement | null; setI(0); setOpen(true); }, []);
  const close = useCallback(() => {
    setOpen(false);
    try { localStorage.setItem(KEY(kind), "done"); } catch {}
    back.current?.focus?.();
  }, [kind]);

  useEffect(() => {
    window.addEventListener(OPEN, start);
    let seen = true;
    try { seen = !!localStorage.getItem(KEY(kind)); } catch {}
    if (auto && !seen) start();
    return () => window.removeEventListener(OPEN, start);
  }, [auto, kind, start]);

  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector<HTMLElement>("[data-tour-next]")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab" && panel.current) {
        // Keep keyboard focus inside the tour while it's open.
        const f = [...panel.current.querySelectorAll<HTMLElement>("button")];
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, i, close]);

  if (!open) return null;
  const s = steps[i];
  const last = i === steps.length - 1;
  return (
    <div className="k-tour-backdrop" onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div ref={panel} role="dialog" aria-modal="true" aria-labelledby="k-tour-title" aria-describedby="k-tour-body" className={`k-tour ${s.accent}`} data-tour={kind}>
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">Step {i + 1} of {steps.length}</p>
          <button type="button" onClick={close} className="text-sm font-semibold text-muted underline underline-offset-4 hover:text-heading">Skip tour</button>
        </div>
        <div className="mt-4 flex items-start gap-4">
          <span className="k-icon !h-12 !w-12"><Icon name={s.icon} className="h-6 w-6" /></span>
          <div className="min-w-0">
            <h2 id="k-tour-title" className="text-xl font-bold">{s.title}</h2>
            {s.where && <p className="mt-1 text-xs font-semibold text-muted">Where: {s.where}</p>}
          </div>
        </div>
        <p id="k-tour-body" className="mt-3 leading-relaxed">{s.body}</p>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="k-dots" aria-hidden>{steps.map((_, n) => <span key={n} data-on={n === i || undefined} />)}</div>
          <div className="flex gap-2">
            {i > 0 && <button type="button" onClick={() => setI(i - 1)} className="btn btn-ghost !min-h-10 text-sm">Back</button>}
            <button type="button" data-tour-next onClick={() => (last ? close() : setI(i + 1))} className="btn btn-primary !min-h-10 text-sm">{last ? "Start exploring" : "Next"}</button>
          </div>
        </div>
      </div>
    </div>
  );
}
