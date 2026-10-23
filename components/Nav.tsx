"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { nav } from "@/content/site";
import { lockScroll, scrollToId } from "@/lib/scroll";

export default function Nav() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pending = useRef<string | null>(null);

  // Highlight the section crossing the middle of the viewport
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("main section[id]");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setActive((e.target as HTMLElement).dataset.nav ?? e.target.id)),
      { rootMargin: "-45% 0px -54% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    // Keep screen-reader swipe navigation inside the menu too, not just Tab
    const behind = document.querySelectorAll<HTMLElement>("body > main, body > footer, body > a");
    behind.forEach((el) => (el.inert = true));
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key !== "Tab" || !panelRef.current) return;
      const items = [toggleRef.current!, ...panelRef.current.querySelectorAll<HTMLElement>("a")];
      const i = items.indexOf(document.activeElement as HTMLElement);
      const next = e.shiftKey ? (i <= 0 ? items.length - 1 : i - 1) : (i + 1) % items.length;
      e.preventDefault();
      items[next].focus();
    };
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      behind.forEach((el) => (el.inert = false));
      lockScroll(false);
      // Scroll only once the lock is released, otherwise Lenis ignores it
      if (pending.current) scrollToId(pending.current);
      pending.current = null;
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open, close]);

  return (
    <header
      id="site-nav"
      className="fixed inset-x-0 top-0 z-50 h-[var(--nav-h)] border-b border-stone/70 bg-cream"
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-full max-w-[1600px] items-center justify-between gap-[5px] px-[var(--gutter)]"
      >
        <a href="#home" className="flex shrink-0 items-center gap-[5px]" aria-label="javadewa serenity, back to top">
          <Image src="/images/logo-mark.png" alt="" width={600} height={403} priority className="h-8 w-auto lg:h-10" />
          <span className="font-display text-[1.55rem] leading-none tracking-[0.22em] text-rosewood lg:text-[1.75rem]">javadewa</span>
        </a>

        <ul className="hidden items-center gap-[5px] lg:flex">
          {nav.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? "true" : undefined}
                className="group relative px-[5px] py-2 text-[1.05rem] font-bold text-mocha transition-colors duration-200 hover:text-espresso aria-[current]:text-plum"
              >
                {item.label}
                <span className="absolute inset-x-[5px] -bottom-0.5 h-px origin-left scale-x-0 bg-current transition-transform duration-300 ease-calm group-hover:scale-x-100 group-aria-[current]:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-[5px]">
          <a
            href="#contact"
            className="hidden h-11 items-center rounded-full bg-plum px-6 text-[1.05rem] font-bold text-cream transition-colors duration-200 hover:bg-plum-deep lg:inline-flex"
          >
            Contact us
          </a>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => (open ? close() : setOpen(true))}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="relative grid size-11 place-items-center rounded-full border border-stone text-espresso lg:hidden"
          >
            <span className={`absolute h-px w-5 bg-current transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-1.5"}`} />
            <span className={`absolute h-px w-5 bg-current transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
            <span className={`absolute h-px w-5 bg-current transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-1.5"}`} />
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        ref={panelRef}
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-[var(--nav-h)] overflow-y-auto bg-cream px-[var(--gutter)] pb-10 pt-6 lg:hidden"
      >
        <ul className="flex flex-col">
          {[{ id: "home", label: "Home" }, ...nav, { id: "contact", label: "Contact" }].map((item) => (
            <li key={item.id} className="border-b border-stone/70">
              <a
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  pending.current = item.id;
                  setOpen(false);
                }}
                aria-current={active === item.id ? "true" : undefined}
                className="flex min-h-14 items-center justify-between font-display text-[1.9rem] font-bold text-espresso aria-[current]:text-plum"
              >
                {item.label}
                <span aria-hidden className="text-xl text-taupe">→</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
