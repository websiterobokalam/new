"use client";
import type { MouseEvent } from "react";

export type Spot = { tag: string; kicker: string; title: string; body: string; count: number; src: string; alt: string };

/**
 * Tall photo panels; the one under the pointer (or keyboard focus) opens up and shows more.
 * Choosing one filters the gallery below without a page load; without JavaScript it is a plain link.
 */
export function GallerySpotlight({ spots, target = "photos" }: { spots: Spot[]; target?: string }) {
  const pick = (e: MouseEvent<HTMLAnchorElement>, tag: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    window.dispatchEvent(new CustomEvent("pg:filter", { detail: tag }));
    document.getElementById(target)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  return (
    <ul className="spot" aria-label="Explore the gallery by theme">
      {spots.map((s, i) => (
        <li key={s.tag} className="spot-item">
          <a href={`?f=${s.tag}#${target}`} className="spot-link" onClick={(e) => pick(e, s.tag)} aria-label={`${s.title}: show ${s.count} photos`}>
            <img src={`${s.src}-800.webp`} srcSet={`${s.src}-800.webp 800w, ${s.src}.webp 1600w`} sizes="(min-width: 900px) 50vw, 80vw" alt={s.alt} loading={i < 3 ? "eager" : "lazy"} decoding="async" />
            <span className="spot-body">
              <span className="spot-kicker">{s.kicker} <b>{s.count}</b></span>
              <span className="spot-title block">{s.title}</span>
              <span className="spot-more"><span><p>{s.body}</p><em>See the photos →</em></span></span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
