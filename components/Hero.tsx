import Image from "next/image";
import { hero } from "@/content/site";
import { ButtonLink } from "./ui";

export default function Hero() {
  return (
    <section id="home" className="screen hero-paper relative isolate flex flex-col overflow-hidden">
      {/* Photo: stacked on mobile, right-hand panel behind a soft wave on desktop */}
      <svg aria-hidden width="0" height="0" className="absolute">
        <clipPath id="hero-wave" clipPathUnits="objectBoundingBox">
          <path d="M0.234 0C0.174 0.09 0.018 0.2 0.012 0.38C0.006 0.55 0.108 0.62 0.15 0.75C0.186 0.86 0.252 0.92 0.3 1H1V0Z" />
        </clipPath>
      </svg>
      <div className="relative order-first h-[42svh] overflow-hidden bg-sand lg:absolute lg:inset-y-0 lg:left-[40%] lg:right-0 lg:h-auto lg:[clip-path:url(#hero-wave)]">
        <div data-hero-img className="absolute inset-0">
          <Image
            src="/images/hero-shala.jpg"
            alt="Candle-lit shala with a flower mandala"
            fill
            sizes="(min-width: 1024px) 60vw, 100vw"
            priority
            className="object-cover"
            style={{ objectPosition: "center 62%" }}
          />
        </div>

        <svg aria-hidden viewBox="0 0 100 10" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px h-6 w-full lg:hidden">
          <path d="M0 10V4C20 0 35 9 58 6C76 4 88 1 100 3V10Z" className="fill-cream" />
        </svg>

        <Foliage className="pointer-events-none absolute -bottom-16 -right-12 hidden w-[min(20vw,19rem)] -rotate-[150deg] opacity-70 blur-[6px] lg:block" />
      </div>

      <Foliage className="pointer-events-none absolute -left-10 -top-12 hidden w-[min(16vw,15rem)] rotate-[8deg] opacity-40 blur-[1px] lg:block" />
      <LineLeaves className="pointer-events-none absolute left-[35%] top-[40%] hidden w-[min(11vw,11rem)] text-peach lg:block" />

      <div className="relative z-10 flex flex-1 flex-col justify-between gap-[5px] px-[var(--gutter)] pb-6 pt-6 lg:w-[46%] lg:py-[min(6svh,3.5rem)] lg:pr-8">
        <div className="flex flex-1 flex-col justify-center gap-[5px]">
          <h1 className="display font-bold text-espresso">
            {hero.title.map((line) => (
              <span key={line} className="block overflow-hidden pb-[0.08em]">
                <span data-hero-line className="block">{line}</span>
              </span>
            ))}
          </h1>
          <p data-reveal className="lead max-w-[30ch] text-mocha">{hero.line}</p>
          <div data-reveal className="flex flex-wrap gap-[5px]">
            <ButtonLink href="#retreats" className="shadow-[0_14px_28px_-14px_rgb(94_43_54/0.75)]">
              Experience the ritual
            </ButtonLink>
            <ButtonLink href="#meditation" variant="outline" className="bg-cream/60 backdrop-blur-sm">
              Meditation from $25
            </ButtonLink>
          </div>
        </div>

        <ul className="flex max-w-[36rem] flex-wrap items-center gap-x-[5px] gap-y-1 border-t border-peach/50 pt-5 text-[1.05rem] text-mocha">
          {hero.facts.map((fact, i) => (
            <li key={fact} className={`items-center gap-[5px] ${i === 2 ? "hidden sm:flex" : "flex"}`}>
              {i > 0 && <span aria-hidden className="size-1.5 rounded-full bg-peach" />}
              {fact}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Out-of-focus sprig framing the corners, like the foreground leaves in a photo. */
function Foliage({ className }: { className: string }) {
  const leaves = [
    [18, 26, 38, 1.5, "moss"],
    [52, 14, 12, 1.25, "sage"],
    [34, 66, 62, 1.6, "sage"],
    [88, 46, 26, 1.15, "moss"],
    [64, 98, 70, 1.35, "moss"],
    [118, 82, 36, 1, "sage"],
  ] as const;
  return (
    <svg viewBox="0 0 200 200" aria-hidden className={className}>
      <path d="M0 0C40 30 90 70 150 110" className="stroke-moss" strokeWidth="2.5" fill="none" />
      {leaves.map(([x, y, r, s, tone], i) => (
        <path
          key={i}
          d="M0 0C14-18 46-22 70 0C46 22 14 18 0 0Z"
          transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}
          className={tone === "moss" ? "fill-moss" : "fill-sage"}
        />
      ))}
    </svg>
  );
}

/** Fine botanical line drawing that sits along the wave. */
function LineLeaves({ className }: { className: string }) {
  // [x, y, rotation, scale] of each leaf along the stem
  const leaves = [
    [42, 160, -125, 1.15],
    [52, 134, -35, 1.1],
    [62, 112, -120, 0.95],
    [72, 88, -38, 0.9],
    [82, 64, -118, 0.75],
    [90, 44, -42, 0.7],
    [101, 14, -75, 0.55],
  ] as const;
  return (
    <svg viewBox="0 0 140 220" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" aria-hidden className={className}>
      <path d="M20 216C34 168 58 92 104 8" opacity="0.8" />
      {leaves.map(([x, y, r, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity="0.75">
          <path d="M0 0C14-13 44-15 66 0C44 15 14 13 0 0Z" vectorEffect="non-scaling-stroke" />
          <path d="M0 0C22 2 44 1 66 0" vectorEffect="non-scaling-stroke" opacity="0.6" />
        </g>
      ))}
    </svg>
  );
}
