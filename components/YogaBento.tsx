import Image from "next/image";
import { forms, yoga } from "@/content/site";
import { Lotus } from "./icons";
import { ButtonLink, Photo } from "./ui";

const [single, five, starter, ten, twenty] = yoga.packages;

function PriceTile({ pkg, className = "", accent }: { pkg: (typeof yoga.packages)[number]; className?: string; accent?: boolean }) {
  return (
    <div
      data-reveal
      className={`flex flex-col justify-end gap-[5px] p-6 lg:p-[min(3.6svh,2rem)] ${accent ? "on-dark bg-plum text-cream" : "bg-cream"} ${className}`}
    >
      <p className={`text-[1.15rem] ${accent ? "text-cream/85" : "text-mocha"}`}>
        {pkg.label}
        {pkg.favourite && <span className="block text-blush">Regulars&rsquo; favourite</span>}
      </p>
      <p className="flex items-baseline gap-[5px]">
        <span className="h2">{pkg.price}</span>
        {pkg.unit && <span className={accent ? "text-cream/80" : "text-mocha"}>{pkg.unit}</span>}
      </p>
    </div>
  );
}

export default function YogaBento() {
  return (
    <section id="yoga" className="screen flex flex-col border-t border-stone bg-cream">
      <div className="grid flex-1 grid-cols-2 gap-px bg-stone lg:grid-cols-4 lg:grid-rows-3">
        <div data-reveal className="col-span-2 flex flex-col justify-center gap-[5px] bg-cream p-6 sm:p-8 lg:p-[min(3.6svh,2rem)]">
          <h2 className="h2">{yoga.title}</h2>
          <div className="flex flex-wrap items-end justify-between gap-[5px]">
            <p className="lead max-w-[30ch] text-mocha">{yoga.line}</p>
            <ButtonLink href={forms.yoga} external>Book a class</ButtonLink>
          </div>
        </div>

        <Photo
          src="/images/yoga-shala.jpg"
          alt="Tree pose in an open bamboo shala"
          sizes="(min-width: 1024px) 25vw, 50vw"
          parallax
          className="min-h-72 lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:min-h-0"
        />
        <PriceTile pkg={single} className="lg:col-start-4 lg:row-start-1" />
        <PriceTile pkg={five} className="lg:col-start-1 lg:row-start-2" />
        <PriceTile pkg={starter} className="lg:col-start-2 lg:row-start-2" />
        <PriceTile pkg={twenty} accent className="lg:col-start-4 lg:row-start-2" />
        <PriceTile pkg={ten} className="lg:col-start-1 lg:row-start-3" />

        <ul data-reveal className="col-span-2 flex flex-col justify-center gap-[5px] bg-sand p-6 sm:p-8 lg:col-start-2 lg:row-start-3 lg:p-[min(3.6svh,2rem)]">
          {yoga.formats.map((f) => (
            <li key={f} className="flex items-center gap-[5px] text-[1.15rem]">
              <Lotus className="shrink-0 text-plum" />
              {f}
            </li>
          ))}
        </ul>

        <div data-reveal className="col-span-2 flex items-center gap-[5px] bg-cream p-6 sm:p-8 lg:col-span-1 lg:col-start-4 lg:row-start-3 lg:flex-col lg:items-start lg:justify-center lg:p-[min(3.6svh,2rem)]">
          <Image src="/images/logo-mark.png" alt="" width={600} height={403} className="h-10 w-auto opacity-90" />
          <p className="text-[1.1rem] leading-snug text-bark">{yoga.note}</p>
        </div>
      </div>
    </section>
  );
}
