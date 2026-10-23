import { margo } from "@/content/site";
import { Lotus } from "./icons";
import { Photo } from "./ui";

export default function Instructor() {
  return (
    <section id="margo" className="screen grid border-t border-stone bg-sand lg:grid-cols-12">
      <Photo
        src="/images/margo.jpg"
        alt="Margo meditating on a rock in the rainforest"
        sizes="(min-width: 1024px) 40vw, 100vw"
        parallax
        position="center 30%"
        className="h-[48svh] lg:col-span-5 lg:h-auto"
      />

      <div className="flex flex-col justify-center gap-[5px] px-[var(--gutter)] py-12 lg:col-span-7 lg:px-14 lg:py-[min(6svh,3.5rem)] xl:px-20">
        <div data-reveal className="flex flex-col gap-[5px]">
          <h2 className="h2">{margo.title}</h2>
          <p className="lead text-plum">
            {margo.name} <span className="text-mocha">· {margo.role}</span>
          </p>
        </div>

        <ul data-reveal className="flex flex-col border-t border-stone">
          {margo.points.map((p) => (
            <li key={p} className="flex items-start gap-[5px] border-b border-stone py-[min(2.2svh,1rem)] text-[1.15rem] text-bark">
              <Lotus className="mt-2 shrink-0 text-plum" />
              {p}
            </li>
          ))}
        </ul>

        <figure data-reveal>
          <blockquote className="h3 max-w-[32ch] text-espresso">
            <span aria-hidden className="text-rosewood">&ldquo;</span>
            {margo.quote}
            <span aria-hidden className="text-rosewood">&rdquo;</span>
          </blockquote>
          <figcaption className="sr-only">Margo, lead instructor</figcaption>
        </figure>
      </div>
    </section>
  );
}
