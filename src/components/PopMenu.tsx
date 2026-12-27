"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";

/**
 * A header pop-up built on <details>. It closes itself:
 * - after a link or option inside it is chosen,
 * - when the page changes (including #section links like /#solutions),
 * - on a tap or click outside it, and on Escape (focus returns to the button),
 * - when another pop-up opens, so only one is ever open.
 */
export function PopMenu({ className, summaryClassName, label, summary, children }: {
  className?: string;
  summaryClassName?: string;
  label: string;
  summary: ReactNode;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();

  // A new page closes the menu.
  useEffect(() => { if (ref.current) ref.current.open = false; }, [pathname]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const close = (focusButton = false) => {
      if (!el.open) return;
      el.open = false;
      if (focusButton) el.querySelector("summary")?.focus();
    };
    const onPointer = (e: PointerEvent) => { if (!el.contains(e.target as Node)) close(); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" && el.open) close(true); };
    // Any link or button chosen inside the panel closes it (the summary itself only toggles).
    const onClick = (e: MouseEvent) => {
      const hit = (e.target as Element).closest("a, button");
      if (hit && el.contains(hit) && !hit.closest("summary")) close(hit.tagName === "BUTTON");
    };
    // Opening this menu closes any other pop-up menu.
    const onToggle = () => {
      if (!el.open) return;
      document.querySelectorAll<HTMLDetailsElement>("details[data-popmenu][open]").forEach((d) => { if (d !== el) d.open = false; });
    };
    const onHash = () => close();
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    el.addEventListener("click", onClick);
    el.addEventListener("toggle", onToggle);
    window.addEventListener("hashchange", onHash);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
      el.removeEventListener("click", onClick);
      el.removeEventListener("toggle", onToggle);
      window.removeEventListener("hashchange", onHash);
    };
  }, []);

  return (
    <details ref={ref} data-popmenu className={className}>
      <summary className={summaryClassName} aria-label={label}>{summary}</summary>
      {children}
    </details>
  );
}
