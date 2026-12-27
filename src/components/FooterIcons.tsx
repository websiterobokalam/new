/** Small inline icons for the footer. Decorative: every use sits next to visible text or an aria-label. */
type P = { className?: string };
const base = (className = "h-5 w-5") => ({ className, viewBox: "0 0 24 24", "aria-hidden": true, focusable: false as const });
const line = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export const IconHQ = ({ className }: P) => (
  <svg {...base(className)} {...line}><path d="M4 21V7l8-4 8 4v14" /><path d="M9 21v-5h6v5" /><path d="M8 10h.01M12 10h.01M16 10h.01M8 13h.01M12 13h.01M16 13h.01" /></svg>
);
export const IconPin = ({ className }: P) => (
  <svg {...base(className)} {...line}><path d="M12 21s-7-6.1-7-11.5A7 7 0 0 1 19 9.5C19 14.9 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
);
export const IconGlobe = ({ className }: P) => (
  <svg {...base(className)} {...line}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg>
);
export const IconPhone = ({ className }: P) => (
  <svg {...base(className)} {...line}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" /></svg>
);
export const IconMail = ({ className }: P) => (
  <svg {...base(className)} {...line}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
);
export const IconClock = ({ className }: P) => (
  <svg {...base(className)} {...line}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
);
export const IconArrow = ({ className }: P) => (
  <svg {...base(className)} {...line}><path d="M7 17 17 7M9 7h8v8" /></svg>
);

const solid = (className?: string) => ({ ...base(className), fill: "currentColor" });
export const SOCIAL_ICONS: Record<string, (p: P) => React.ReactElement> = {
  LinkedIn: ({ className }) => (
    <svg {...solid(className)}><path d="M4.98 3.5A2.5 2.5 0 1 1 5 8.5a2.5 2.5 0 0 1-.02-5ZM3 9.75h4V21H3V9.75Zm7 0h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.6 4.77 6V21h-4v-5c0-1.2-.02-2.75-1.67-2.75-1.68 0-1.93 1.3-1.93 2.66V21h-4V9.75Z" /></svg>
  ),
  Instagram: ({ className }) => (
    <svg {...base(className)} {...line}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></svg>
  ),
  Facebook: ({ className }) => (
    <svg {...solid(className)}><path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.25-1.46 1.5-1.46h1.6V4.46A21 21 0 0 0 14.27 4.3c-2.3 0-3.87 1.4-3.87 3.98v2.22H7.8v3h2.6V21h3.1Z" /></svg>
  ),
  YouTube: ({ className }) => (
    <svg {...solid(className)}><path d="M21.6 7.2a2.5 2.5 0 0 0-1.77-1.77C18.27 5 12 5 12 5s-6.27 0-7.83.43A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.77 1.77C5.73 19 12 19 12 19s6.27 0 7.83-.43a2.5 2.5 0 0 0 1.77-1.77A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3-5.2 3Z" /></svg>
  ),
  Pinterest: ({ className }) => (
    <svg {...solid(className)}><path d="M12 2a10 10 0 0 0-3.64 19.31c-.09-.78-.17-1.98.03-2.84l1.2-5.1s-.3-.62-.3-1.53c0-1.43.83-2.5 1.87-2.5.88 0 1.3.66 1.3 1.46 0 .89-.56 2.21-.86 3.44-.24 1.03.52 1.87 1.53 1.87 1.84 0 3.25-1.94 3.25-4.73 0-2.47-1.78-4.2-4.31-4.2-2.94 0-4.66 2.2-4.66 4.48 0 .89.34 1.84.77 2.36a.3.3 0 0 1 .07.3l-.29 1.15c-.04.19-.15.23-.34.14-1.27-.59-2.06-2.44-2.06-3.93 0-3.2 2.33-6.14 6.71-6.14 3.52 0 6.26 2.51 6.26 5.87 0 3.5-2.21 6.33-5.28 6.33-1.03 0-2-.54-2.33-1.17l-.64 2.42c-.23.88-.85 1.99-1.27 2.66A10 10 0 1 0 12 2Z" /></svg>
  ),
};
