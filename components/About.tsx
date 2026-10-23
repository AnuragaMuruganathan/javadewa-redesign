import { about } from "@/content/site";
import { Lotus } from "./icons";
import { Photo } from "./ui";

export default function About() {
  return (
    <section id="about" className="screen grid border-t border-stone bg-sand lg:grid-cols-2">
      <div className="flex flex-col gap-[5px] px-[var(--gutter)] pb-10 pt-4 lg:py-[min(3svh,1.5rem)] lg:pr-12">
        {/* Rows share the column's height so the section has no dead band above or below */}
        <ol className="flex flex-col lg:flex-1">
          {about.words.map(({ word, meaning }, i) => (
            <li
              key={word}
              data-reveal
              className="grid grid-cols-[2.25rem_1fr] content-center items-baseline gap-x-[5px] border-b lg:flex-1 border-stone py-[min(3.6svh,1.75rem)] sm:grid-cols-[2.75rem_minmax(0,1fr)_minmax(0,1fr)]"
            >
              <span aria-hidden className="h3 text-rosewood">{i === 0 ? <Lotus className="h-auto w-7" /> : i === 1 ? "+" : "="}</span>
              <span className={`h2 ${i === 2 ? "text-plum" : "text-espresso"}`}>{word}</span>
              <span className="col-start-2 text-[1.1rem] text-mocha sm:col-start-3">{meaning}</span>
            </li>
          ))}
        </ol>
        <p data-reveal className="lead max-w-[40ch] pt-4 text-bark lg:pt-[min(3svh,1.5rem)]">{about.line}</p>
      </div>

      <div className="grid min-h-[52svh] grid-cols-3 grid-rows-[1.15fr_1fr] gap-px bg-stone lg:min-h-0">
        {about.images.map((img, i) => (
          <Photo
            key={img.src}
            {...img}
            parallax
            sizes={i === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 17vw, 33vw"}
            className={i === 0 ? "col-span-3" : ""}
          />
        ))}
      </div>
    </section>
  );
}
