import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

export const ArrowRight = (p: P) => (
  <svg {...base} {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const ArrowLeft = (p: P) => (
  <svg {...base} {...p}><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
);
export const Close = (p: P) => (
  <svg {...base} {...p}><path d="M6 6l12 12M18 6L6 18" /></svg>
);
export const Pin = (p: P) => (
  <svg {...base} {...p}><path d="M12 21s-7-6.2-7-11.5a7 7 0 0114 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
);
export const Mail = (p: P) => (
  <svg {...base} {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3.5 6.5L12 13l8.5-6.5" /></svg>
);
export const Phone = (p: P) => (
  <svg {...base} {...p}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" /></svg>
);
export const Calendar = (p: P) => (
  <svg {...base} {...p}><rect x="3.5" y="5" width="17" height="15" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4" /></svg>
);
export const Instagram = (p: P) => (
  <svg {...base} {...p}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" /></svg>
);
export const TikTok = (p: P) => (
  <svg {...base} {...p}><path d="M14 3v11.5a3.5 3.5 0 11-3.5-3.5M14 3c.5 2.8 2.4 4.6 5 5" /></svg>
);
export const WhatsApp = (p: P) => (
  <svg {...base} {...p}><path d="M4 20l1.3-4A8 8 0 1112 20a8 8 0 01-4-1.1z" /><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l.8-1.8-2-1-1 .9a4.5 4.5 0 01-2.4-2.4l.9-1-1-2z" /></svg>
);

/** Small lotus used as a list bullet, echoing the logo. */
export const Lotus = (p: P) => (
  <svg width="16" height="12" viewBox="0 0 32 24" aria-hidden {...p}>
    <path d="M16 1c-3 4-3.6 10-0.6 18 0 0-.4-11 4-15C18.6 2.6 17.4 1.6 16 1z" fill="currentColor" opacity=".55" />
    <path d="M16 1c3 4 3.6 10 .6 18 0 0 .4-11-4-15C13.4 2.6 14.6 1.6 16 1z" fill="currentColor" />
    <path d="M1 12c6 0 11 3 14 10C9 20 4 17 1 12z" fill="currentColor" />
    <path d="M31 12c-6 0-11 3-14 10 6-2 11-5 14-10z" fill="currentColor" opacity=".55" />
  </svg>
);
