import type Lenis from "lenis";

let lenis: Lenis | null = null;

export const setLenis = (instance: Lenis | null) => {
  lenis = instance;
};

export const getLenis = () => lenis;

const navHeight = () => document.getElementById("site-nav")?.offsetHeight ?? 0;

/** Scroll so the section's top sits exactly under the fixed nav. */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = id === "home" || id === "main" ? 0 : el.getBoundingClientRect().top + window.scrollY - navHeight();
  // Skip-link targets take focus so keyboard users actually land there
  if (el.tabIndex === -1 && el.hasAttribute("tabindex")) el.focus({ preventScroll: true });
  if (lenis) lenis.scrollTo(top, { duration: 1.2 });
  else window.scrollTo({ top, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  history.replaceState(null, "", id === "home" || id === "main" ? location.pathname : `#${id}`);
}

export function lockScroll(locked: boolean) {
  if (locked) lenis?.stop();
  else lenis?.start();
  document.documentElement.style.overflow = locked ? "hidden" : "";
}
