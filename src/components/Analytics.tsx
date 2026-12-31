"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

/**
 * Google Analytics 4 and Hotjar, consent first.
 *
 * - Nothing loads unless NEXT_PUBLIC_GA_ID or NEXT_PUBLIC_HOTJAR_ID is set AND
 *   the visitor taps "Allow". Hotjar records clicks, taps, scrolling and mouse
 *   movement on public pages; what people type into forms is hidden by Hotjar.
 * - Never on the signed-in app, sign-in pages or the children's booking flow,
 *   and never with Google's advertising features (signals, ad personalisation,
 *   ad storage): our privacy notice promises no tracking of children and no
 *   advertising cookies.
 * - The choice is remembered on this device; "Cookie settings" in the footer
 *   reopens it. Declining removes the analytics cookies.
 */

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const HOTJAR_ID = /^\d{5,10}$/.test((process.env.NEXT_PUBLIC_HOTJAR_ID ?? "").trim()) ? process.env.NEXT_PUBLIC_HOTJAR_ID!.trim() : undefined;
/** Any optional tool configured? Without one there is nothing to ask about, so no banner. */
const ANY = Boolean(GA_ID || HOTJAR_ID);
const KEY = "rk-analytics";
type Choice = "granted" | "denied" | null;

/** Pages where analytics never runs, whatever the visitor chose. */
const EXCLUDED = [/^\/app(\/|$)/, /^\/login(\/|$)/, /^\/learn\/build-session/, /^\/kalamites\/apply/, /^\/certificates\//, /^\/api\//];
export const analyticsAllowedOn = (path: string) => !EXCLUDED.some((r) => r.test(path));

type Gtag = (...args: unknown[]) => void;
type Hj = ((...args: unknown[]) => void) & { q?: unknown[] };
declare global { interface Window { dataLayer?: unknown[]; gtag?: Gtag; hj?: Hj; _hjSettings?: { hjid: number; hjsv: number }; rkTrack?: (event: string, params?: Record<string, string | number>) => void } }

const read = (): Choice => { try { const v = localStorage.getItem(KEY); return v === "granted" || v === "denied" ? v : null; } catch { return null; } };
const save = (v: Exclude<Choice, null>) => { try { localStorage.setItem(KEY, v); } catch {} };

function load() {
  if (!GA_ID || window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer!.push(arguments); } as Gtag;
  // Consent mode: everything advertising stays denied for good.
  window.gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
  window.gtag("js", new Date());
  window.gtag("config", GA_ID, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  document.head.appendChild(s);
}

/** Hotjar's standard tracking code (static.hotjar.com/c/hotjar-<Site ID>.js?sv=6). */
function loadHotjar() {
  if (!HOTJAR_ID || window.hj) return;
  window.hj = window.hj || (function hj(...args: unknown[]) { (window.hj!.q = window.hj!.q || []).push(args); } as Hj);
  window._hjSettings = { hjid: Number(HOTJAR_ID), hjsv: 6 };
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://static.hotjar.com/c/hotjar-${window._hjSettings.hjid}.js?sv=${window._hjSettings.hjsv}`;
  document.head.appendChild(s);
}

function clearCookies() {
  try { for (const k of Object.keys(localStorage)) if (/^_hj/.test(k)) localStorage.removeItem(k); for (const k of Object.keys(sessionStorage)) if (/^_hj/.test(k)) sessionStorage.removeItem(k); } catch {}
  for (const c of document.cookie.split(";")) {
    const name = c.split("=")[0].trim();
    if (/^_ga|^_hj/.test(name)) for (const d of [location.hostname, `.${location.hostname.replace(/^www\./, "")}`]) document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${d}`;
  }
}

/** Hotjar's verification visit for this site's ID. */
const verifying = () => { try { return !!HOTJAR_ID && new URLSearchParams(location.search).get("hjVerifyInstall") === HOTJAR_ID; } catch { return false; } };

export function Analytics() {
  const path = usePathname() || "/";
  const [choice, setChoice] = useState<Choice>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!ANY) return;
    const c = read();
    setChoice(c);
    if (c === null && analyticsAllowedOn(location.pathname)) setOpen(true);
    // Hotjar's "Verify installation" opens the site with ?hjVerifyInstall=<Site ID>.
    // Hotjar still waits for consent: the banner opens (even if this browser said
    // no before) so the person verifying can tap Allow, and then the check passes.
    if (verifying() && c !== "granted" && analyticsAllowedOn(location.pathname)) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener("rk-cookie-settings", reopen);
    return () => window.removeEventListener("rk-cookie-settings", reopen);
  }, []);

  // A page view per route, only with consent and only where allowed.
  useEffect(() => {
    if (!ANY) return;
    if (!analyticsAllowedOn(path)) {
      // Hotjar records continuously once loaded. Moving into a page where it must
      // not run (sign-in, account, children's pages) reloads the page without it.
      if (window.hj) location.reload();
      return;
    }
    if (choice !== "granted") return;
    if (GA_ID) {
      load();
      window.gtag?.("event", "page_view", { page_path: path, page_location: location.href, page_title: document.title });
    }
    loadHotjar();
  }, [path, choice]);

  // Conversions (no personal data): forms call window.rkTrack("generate_lead", { form: "school_demo" }).
  useEffect(() => {
    window.rkTrack = (event, params) => { if (choice === "granted" && analyticsAllowedOn(location.pathname)) window.gtag?.("event", event, params); };
  }, [choice]);

  if (!ANY || !open || !analyticsAllowedOn(path)) return null;
  const decide = (v: Exclude<Choice, null>) => {
    save(v); setChoice(v); setOpen(false);
    if (v === "denied") {
      clearCookies();
      // A loaded Hotjar keeps recording until the page reloads.
      if (window.hj) location.reload();
    }
  };
  const tools = [GA_ID && "Google Analytics to count visits and see which pages help", HOTJAR_ID && "Hotjar to see how people click, tap and scroll so we can fix confusing pages (it never records what you type)"].filter(Boolean).join(", and ");
  return (
    <div role="dialog" aria-modal="false" aria-labelledby="ck-h" className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-xl rounded-2xl border border-line bg-surface p-5 shadow-[var(--shadow-lift)] sm:bottom-5" data-noprint>
      <p id="ck-h" className="font-semibold text-heading">Help us improve robokalam.com?</p>
      {verifying() && <p className="mt-1 text-sm font-semibold text-heading">Checking the Hotjar installation? Tap &quot;Allow analytics&quot;: Hotjar runs only after consent.</p>}
      <p className="mt-1 text-sm text-muted">
        With your OK we use {tools}. No advertising, no tracking across other sites, and never on your account or children&apos;s pages. For adults only. <Link className="underline" href="/privacy#cookies">Details</Link>
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className="btn btn-primary !min-h-10" onClick={() => decide("granted")}>Allow analytics</button>
        <button type="button" className="btn btn-ghost !min-h-10" onClick={() => decide("denied")}>No thanks</button>
      </div>
    </div>
  );
}

/** Footer link that reopens the choice. */
export function CookieSettingsLink({ className = "" }: { className?: string }) {
  if (!ANY) return null;
  return <button type="button" className={className} onClick={() => window.dispatchEvent(new Event("rk-cookie-settings"))}>Cookie settings</button>;
}
