import Image from "next/image";
import { contact, footer, nav } from "@/content/site";
import { Instagram, Mail, Phone, Pin, TikTok, WhatsApp } from "./icons";
import { Photo } from "./ui";

export default function Footer() {
  const details = [
    { icon: Pin, text: contact.address },
    { icon: Mail, text: contact.email, href: `mailto:${contact.email}` },
    { icon: Phone, text: contact.phone, href: contact.phoneHref },
  ];
  const socials = [
    { icon: Instagram, label: "Instagram", href: contact.instagram },
    { icon: TikTok, label: "TikTok", href: contact.tiktok },
    { icon: WhatsApp, label: "WhatsApp", href: contact.whatsapp },
  ];

  return (
    <footer id="contact" className="on-dark half-screen grid bg-espresso text-cream lg:grid-cols-12">
      <Photo
        src="/images/footer.jpg"
        alt="Three women holding marigolds in the Balinese rainforest"
        sizes="(min-width: 1024px) 33vw, 100vw"
        parallax
        position="center 70%"
        className="h-[32svh] lg:col-span-4 lg:h-auto"
      />

      <div className="flex flex-col justify-between gap-[5px] px-[var(--gutter)] py-10 lg:col-span-8 lg:px-12 lg:py-[min(4svh,2.25rem)] xl:px-16">
        <div className="flex flex-wrap items-start justify-between gap-[5px]">
          <h2 data-reveal className="h2">{footer.title}</h2>
          <Image src="/images/logo-light.png" alt="javadewa logo" width={360} height={319} className="h-[min(9svh,4.5rem)] w-auto" />
        </div>

        <div className="grid gap-[5px] md:grid-cols-2">
          <ul data-reveal className="flex flex-col gap-[5px]">
            {details.map(({ icon: Icon, text, href }) => (
              <li key={text} className="flex items-center gap-[5px] text-[1.15rem]">
                <Icon className="size-5 shrink-0 text-peach" />
                {href ? (
                  <a href={href} className="underline-offset-4 hover:text-peach hover:underline">{text}</a>
                ) : (
                  text
                )}
              </li>
            ))}
          </ul>
          <div data-reveal className="flex flex-col gap-[5px]">
            <ul className="flex gap-[5px]">
              {socials.map(({ icon: Icon, label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label} (opens in a new tab)`}
                    className="grid size-12 place-items-center rounded-full border border-cream/30 transition-colors duration-200 hover:border-peach hover:bg-peach hover:text-espresso"
                  >
                    <Icon />
                  </a>
                </li>
              ))}
            </ul>
            <ul className="grid grid-cols-3 gap-x-[5px] text-stone">
              {nav.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="inline-block py-1 hover:text-peach">{n.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-[5px] border-t border-bark pt-4 text-[0.98rem] text-stone">
          <p>{footer.copyright}</p>
          <a href="#home" className="hover:text-peach">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
