"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Page-wide motion, driven by data attributes:
 *  data-reveal      fade-up on enter (batched, so siblings stagger)
 *  data-parallax    image drifts inside its overflow-hidden frame
 *  data-hero-img / data-hero-line   intro timeline
 *  data-hscroll     horizontal track scrubbed by vertical scroll (desktop)
 */
export default function Motion() {
  useGSAP(() => {
    const root = document.documentElement;
    const mm = gsap.matchMedia();

    mm.add(
      { motion: "(prefers-reduced-motion: no-preference)", desktop: "(min-width: 1024px)" },
      (ctx) => {
        const { motion, desktop } = ctx.conditions as { motion: boolean; desktop: boolean };
        if (!motion) return;

        gsap.set("[data-reveal]", { autoAlpha: 0, y: 28 });
        ScrollTrigger.batch("[data-reveal]", {
          start: "top 90%",
          once: true,
          onEnter: (els) =>
            gsap.to(els, { autoAlpha: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.08, overwrite: true }),
        });

        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: "none",
              scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });

        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .fromTo("[data-hero-img]", { scale: 1.08 }, { scale: 1, duration: 1.8 }, 0)
          .fromTo("[data-hero-line]", { yPercent: 105 }, { yPercent: 0, duration: 1.1, stagger: 0.12 }, 0.15);

        if (desktop) {
          gsap.utils.toArray<HTMLElement>("[data-hscroll]").forEach((track) => {
            gsap.to(track, {
              x: () => -Math.max(0, track.scrollWidth - (track.parentElement?.clientWidth ?? 0)),
              ease: "none",
              scrollTrigger: {
                trigger: track,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
                invalidateOnRefresh: true,
              },
            });
          });
        }
      },
    );

    root.dataset.motion = "on";
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    return () => {
      window.removeEventListener("load", refresh);
      mm.revert();
    };
  });

  return null;
}
