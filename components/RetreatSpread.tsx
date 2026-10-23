import type { Retreat } from "@/content/site";
import { Lotus } from "./icons";
import { ButtonLink, Photo } from "./ui";

type Props = { retreat: Retreat; id: string; flip?: boolean; dark?: boolean };

export default function RetreatSpread({ retreat, id, flip, dark }: Props) {
  const [main, ...side] = retreat.images;
  const muted = dark ? "text-stone" : "text-mocha";

  return (
    <section
      id={id}
      data-nav="retreats"
      aria-labelledby={`${retreat.id}-title`}
      className={`screen grid lg:grid-cols-12 ${dark ? "on-dark bg-espresso text-cream" : "border-t border-stone bg-cream text-espresso"}`}
    >
      <div className={`grid min-h-[44svh] grid-cols-[1.4fr_1fr] grid-rows-2 gap-px lg:col-span-6 lg:min-h-0 xl:col-span-7 ${dark ? "bg-bark" : "bg-stone"} ${flip ? "lg:order-2" : ""}`}>
        <Photo {...main} parallax sizes="(min-width: 1024px) 34vw, 60vw" className="row-span-2" />
        {side.map((img) => (
          <Photo key={img.src} {...img} parallax sizes="(min-width: 1024px) 24vw, 40vw" />
        ))}
      </div>

      <div className="flex flex-col justify-center gap-[5px] px-[var(--gutter)] py-12 lg:col-span-6 lg:px-12 xl:col-span-5 lg:py-[min(6svh,3.5rem)] xl:px-16">
        <div data-reveal className="flex flex-col gap-[5px]">
          <h2 id={`${retreat.id}-title`} className="h2">{retreat.title}</h2>
          <p className={`lead ${dark ? "text-peach" : "text-plum"}`}>{retreat.meta}</p>
        </div>

        <p data-reveal className={`lead max-w-[42ch] ${muted}`}>{retreat.line}</p>

        <ul data-reveal className="grid gap-[5px] sm:grid-cols-2">
          {retreat.includes.map((item) => (
            <li key={item} className="flex items-start gap-[5px] text-[1.05rem] leading-snug">
              <Lotus className={`mt-1.5 shrink-0 ${dark ? "text-peach" : "text-plum"}`} />
              {item}
            </li>
          ))}
        </ul>

        <div data-reveal className={`flex flex-wrap items-end justify-between gap-[5px] border-t pt-[min(3svh,1.5rem)] ${dark ? "border-bark" : "border-stone"}`}>
          <div>
            <p className="flex items-baseline gap-[5px]">
              <span className="h3">{retreat.price}</span>
              <span className={muted}>{retreat.priceNote}</span>
            </p>
            {retreat.extra && <p className={`text-[1rem] ${muted}`}>{retreat.extra}</p>}
          </div>
          <ButtonLink href={retreat.href} external variant={dark ? "light" : "primary"}>Book now</ButtonLink>
        </div>
      </div>
    </section>
  );
}
