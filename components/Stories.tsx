"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { gallery, testimonials } from "@/content/site";
import { ArrowLeft, ArrowRight } from "./icons";

const INTERVAL = 6500;

export default function Stories() {
  const [index, setIndex] = useState(0);
  // Auto-rotates with no play/pause control; reduced motion turns it off, hover/focus holds it
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const total = testimonials.length;

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing || held) return;
    const t = window.setTimeout(() => setIndex((i) => (i + 1) % total), INTERVAL);
    return () => window.clearTimeout(t);
  }, [index, playing, held, total]);

  const go = (step: number) => setIndex((i) => (i + step + total) % total);
  const btn =
    "grid size-12 place-items-center rounded-full border border-stone text-espresso transition-colors duration-200 hover:border-espresso hover:bg-espresso hover:text-cream";

  return (
    <section id="stories" aria-labelledby="stories-title" className="screen flex flex-col border-t border-stone bg-cream">
      <div
        className="grid flex-1 gap-[5px] px-[var(--gutter)] py-12 lg:grid-cols-12 lg:py-[min(6svh,3.5rem)]"
        onMouseEnter={() => setHeld(true)}
        onMouseLeave={() => setHeld(false)}
        onFocus={() => setHeld(true)}
        onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHeld(false)}
      >
        <h2 data-reveal id="stories-title" className="h2 lg:col-span-4">guest stories</h2>

        <div data-reveal className="flex flex-col justify-center gap-[5px] lg:col-span-8">
          <div
            className="grid"
            role="region"
            aria-roledescription="carousel"
            aria-label="Guest stories"
            aria-live={playing && !held ? "off" : "polite"}
          >
            {testimonials.map((t, i) => (
              <figure
                key={t.name}
                aria-roledescription="slide"
                aria-label={t.name}
                aria-hidden={i !== index}
                className={`col-start-1 row-start-1 flex flex-col justify-center gap-[5px] transition-[opacity,transform,visibility] duration-700 ease-calm ${
                  i === index ? "visible translate-y-0 opacity-100" : "invisible translate-y-3 opacity-0"
                }`}
              >
                <blockquote className="h3 max-w-[36ch] text-espresso">
                  <span aria-hidden className="text-rosewood">&ldquo;</span>
                  {t.quote}
                  <span aria-hidden className="text-rosewood">&rdquo;</span>
                </blockquote>
                <figcaption className="flex items-center gap-[5px]">
                  <span className="relative size-14 shrink-0 overflow-hidden rounded-full bg-stone">
                    <Image src={t.src} alt="" fill sizes="56px" className="object-cover" />
                  </span>
                  <span className="leading-tight">
                    <span className="block text-[1.2rem]">{t.name}</span>
                    <span className="text-mocha">{t.place}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="flex items-center gap-[5px]">
            <button type="button" className={btn} onClick={() => go(-1)} aria-label="Previous story">
              <ArrowLeft />
            </button>
            <button type="button" className={btn} onClick={() => go(1)} aria-label="Next story">
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>

      {/* Native swipe on touch; scroll-scrubbed horizontal drift on desktop */}
      <div className="no-scrollbar snap-x snap-mandatory overflow-x-auto lg:snap-none lg:overflow-hidden">
        <ul data-hscroll className="flex w-max gap-px bg-stone pt-px" aria-label="Retreat gallery">
          {gallery.map((g) => (
            <li key={g.src} className="relative h-[34svh] min-h-52 w-[min(26svh,70vw)] shrink-0 snap-start bg-sand lg:h-[min(36svh,22rem)] lg:w-[19vw]">
              <Image src={g.src} alt={g.alt} fill sizes="(min-width: 1024px) 19vw, 70vw" className="object-cover" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
