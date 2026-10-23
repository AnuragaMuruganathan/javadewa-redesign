"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { journal, type JournalPost } from "@/content/journal";
import { lockScroll } from "@/lib/scroll";
import { ArrowRight, Close, Lotus } from "./icons";

export default function Journal() {
  const [post, setPost] = useState<JournalPost | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (post && !dialog.open) {
      dialog.showModal();
      dialog.scrollTop = 0;
      lockScroll(true);
    }
  }, [post]);

  const onClose = () => {
    lockScroll(false);
    setPost(null);
    opener.current?.focus();
  };

  return (
    <section id="journal" className="half-screen flex flex-col justify-center gap-[5px] border-t border-stone bg-cream px-[var(--gutter)] py-12 lg:py-[min(4svh,2.25rem)]">
      <div data-reveal className="flex flex-wrap items-end justify-between gap-[5px]">
        <h2 className="h2">the shala journal</h2>
        <p className="text-[1.1rem] text-mocha">Notes on healing, tantra and Balinese ritual.</p>
      </div>

      <ul className="grid gap-px overflow-hidden rounded-2xl border border-stone bg-stone md:grid-cols-3">
        {journal.map((p) => (
          <li key={p.slug} data-reveal className="bg-cream">
            <button
              type="button"
              onClick={(e) => {
                opener.current = e.currentTarget;
                setPost(p);
              }}
              className="group grid h-full w-full grid-cols-[38%_1fr] items-stretch text-left"
              aria-haspopup="dialog"
            >
              <span className="relative block min-h-[min(17svh,9rem)] overflow-hidden bg-sand">
                <Image src={p.cover} alt="" fill sizes="(min-width: 768px) 14vw, 38vw" className="object-cover transition-transform duration-700 ease-calm group-hover:scale-105" />
              </span>
              <span className="flex flex-col justify-between gap-[5px] p-[min(2.4svh,1.25rem)]">
                <span className="text-[0.98rem] text-mocha">{p.readTime} read</span>
                <span className="text-[1.25rem] leading-snug text-espresso">{p.title}</span>
                <span className="inline-flex items-center gap-[5px] text-plum">
                  Read
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={onClose}
        onClick={(e) => e.target === dialogRef.current && dialogRef.current?.close()}
        aria-labelledby="journal-title"
        data-lenis-prevent
        className="m-auto h-[min(92svh,60rem)] w-[min(100vw-2rem,52rem)] max-w-none overflow-y-auto overscroll-contain rounded-3xl bg-cream p-0 text-espresso shadow-2xl"
      >
        {post && (
          <article>
            {/* Zero-height sticky bar keeps the close button reachable while reading */}
            <div className="sticky top-0 z-10 flex h-0 justify-end">
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="m-4 grid size-11 place-items-center rounded-full bg-cream text-espresso shadow-md transition-colors hover:bg-espresso hover:text-cream"
                aria-label="Close article"
              >
                <Close />
              </button>
            </div>
            <div className="relative aspect-[16/8] w-full bg-sand">
              <Image src={post.cover} alt="" fill sizes="52rem" className="object-cover" />
            </div>
            <div className="flex flex-col gap-[5px] px-6 py-8 sm:px-12 sm:py-10">
              <p className="text-mocha">{post.readTime} read</p>
              <h3 id="journal-title" className="h2">{post.title}</h3>
              <div className="flex flex-col gap-[5px] text-[1.1rem] leading-relaxed text-bark">
                {post.blocks.map((b, i) =>
                  b.type === "h2" ? (
                    <h4 key={i} className="h3 text-espresso">{b.text}</h4>
                  ) : b.type === "h3" ? (
                    <h5 key={i} className="text-[1.35rem] text-plum">{b.text}</h5>
                  ) : b.type === "li" ? (
                    <p key={i} className="flex gap-[5px]">
                      <Lotus className="mt-2 shrink-0 text-plum" />
                      <span>
                        {"label" in b && b.label && <span className="text-espresso">{b.label}: </span>}
                        {b.text}
                      </span>
                    </p>
                  ) : (
                    <p key={i}>{b.text}</p>
                  ),
                )}
              </div>
            </div>
          </article>
        )}
      </dialog>
    </section>
  );
}
