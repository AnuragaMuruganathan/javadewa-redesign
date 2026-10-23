import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowRight } from "./icons";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "light" | "ghost-light";
  external?: boolean;
  className?: string;
};

const variants = {
  primary: "bg-plum text-cream hover:bg-plum-deep",
  outline: "border border-espresso/30 text-espresso hover:border-espresso hover:bg-espresso hover:text-cream",
  light: "bg-cream text-espresso hover:bg-peach",
  "ghost-light": "border border-cream/40 text-cream hover:border-cream hover:bg-cream hover:text-espresso",
};

export function ButtonLink({ href, children, variant = "primary", external, className = "" }: ButtonProps) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group inline-flex h-12 items-center justify-center gap-[5px] rounded-full px-7 text-[1.1rem] transition-colors duration-200 ${variants[variant]} ${className}`}
    >
      {children}
      <ArrowRight className="size-[18px] transition-transform duration-200 ease-calm group-hover:translate-x-1" />
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  );
}

type PhotoProps = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  parallax?: boolean;
  priority?: boolean;
  position?: string;
  hero?: boolean;
};

/** Image filling its frame; the optional parallax layer is oversized so edges never show. */
export function Photo({ src, alt, sizes, className = "", parallax, priority, position = "center", hero }: PhotoProps) {
  return (
    <div className={`relative overflow-hidden bg-sand ${className}`}>
      <div
        className={`absolute inset-x-0 ${parallax ? "-inset-y-[7%]" : "inset-y-0"}`}
        {...(parallax ? { "data-parallax": "" } : {})}
        {...(hero ? { "data-hero-img": "" } : {})}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
          style={{ objectPosition: position }}
        />
      </div>
    </div>
  );
}
