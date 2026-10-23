import Image from "next/image";
import { forms, meditation, prana } from "@/content/site";
import { Calendar, Pin } from "./icons";
import { ButtonLink, Photo } from "./ui";

export default function PranaMeditation() {
  return (
    <section id="events" className="screen grid border-t border-stone lg:grid-cols-2">
      <div className="flex flex-col justify-center gap-[5px] bg-sand px-[var(--gutter)] py-12 lg:px-12 lg:py-[min(6svh,3.5rem)] xl:px-16">
        <div data-reveal className="flex flex-col gap-[5px]">
          <h2 className="display">{prana.title}</h2>
          <p className="lead text-plum">{prana.subtitle}</p>
        </div>

        <p data-reveal className="text-[1.15rem] text-bark">
          {prana.practices.map((p, i) => (
            <span key={p}>
              {i > 0 && <span aria-hidden className="px-[5px] text-peach">~</span>}
              {p}
            </span>
          ))}
        </p>

        <dl data-reveal className="grid grid-cols-1 gap-px min-[420px]:grid-cols-2 overflow-hidden rounded-2xl border border-stone bg-stone">
          {[
            { icon: <Calendar className="size-5 text-plum" />, term: "Dates", value: prana.date },
            { icon: <Pin className="size-5 text-plum" />, term: "Location", value: prana.place },
          ].map((d) => (
            <div key={d.term} className="bg-cream px-4 py-3.5">
              <dt className="sr-only">{d.term}</dt>
              <dd className="flex items-center gap-[5px] text-[1.1rem]">
                {d.icon}
                {d.value}
              </dd>
            </div>
          ))}
          <div className="flex flex-wrap items-baseline gap-x-[5px] bg-cream px-4 py-3.5 min-[420px]:col-span-2">
            <dt className="sr-only">Early bird price</dt>
            <dd className="flex flex-wrap items-baseline gap-x-[5px]">
              <span className="h3 text-espresso">{prana.price}</span>
              <span className="text-mocha">{prana.priceNote}</span>
            </dd>
            <dd className="w-full text-[1rem] text-mocha">{prana.stay}</dd>
          </div>
        </dl>

        <div data-reveal className="flex flex-wrap items-end justify-between gap-[5px]">
          <ul className="flex gap-[5px]" aria-label="Facilitators">
            {prana.facilitators.map((f) => (
              <li key={f.name} className="flex w-[min(13svh,6.5rem)] flex-col gap-[5px] text-center">
                <span className="relative block aspect-[3/4] w-full overflow-hidden rounded-t-full bg-stone">
                  <Image src={f.src} alt={`${f.name}, ${f.role} facilitator`} fill sizes="120px" className="object-cover object-top" />
                </span>
                <span className="leading-tight">
                  <span className="block text-[1.1rem] font-bold">{f.name}</span>
                  <span className="text-[0.85rem] text-mocha">{f.role}</span>
                </span>
              </li>
            ))}
          </ul>
          <ButtonLink href={forms.prana} external>Pre-book</ButtonLink>
        </div>
      </div>

      <div id="meditation" data-nav="events" className="on-dark relative isolate flex min-h-[80svh] flex-col justify-start overflow-hidden text-cream lg:min-h-0">
        <Photo
          src="/images/meditation.jpg"
          alt="Silhouette meditating at sunset by the sea"
          sizes="(min-width: 1024px) 50vw, 100vw"
          parallax
          position="center bottom"
          className="!absolute inset-0 -z-10"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-espresso via-espresso/55 to-espresso/0" />
        <div className="flex flex-col gap-[5px] px-[var(--gutter)] pb-24 pt-10 lg:px-12 lg:pt-[min(7svh,3.5rem)] xl:px-16">
          <h2 data-reveal className="h2">{meditation.title}</h2>
          <p data-reveal className="lead max-w-[34ch] text-cream/85">{meditation.line}</p>
          <div data-reveal className="flex flex-wrap items-center justify-between gap-[5px] border-t border-cream/25 pt-5">
            <p className="leading-tight">
              <span className="h3 block text-peach">{meditation.price}</span>
              <span className="text-cream/80">{meditation.meta}</span>
            </p>
            <ButtonLink href={forms.meditation} external variant="light">RSVP now</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
