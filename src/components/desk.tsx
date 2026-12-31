"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

type Mode = "read" | "learn";
const modes: { id: Mode; button: string; title: string; text: string; src: string; alt: string }[] = [
  {
    id: "read", button: "Reading", title: "I read a lot of psychology.",
    text: "Mostly on behaviour, and on how people and teams make decisions. It shapes how I think about work.",
    src: "/photo/reading.webp", alt: "Lalith in a yellow chair by a tall window, with an open book",
  },
  {
    id: "learn", button: "Upskilling", title: "I keep upskilling in AI.",
    text: "I learn best by building something with it, which is how I approached both Gobble and HRX.",
    src: "/photo/laptop.webp", alt: "Lalith working on a laptop at a table, with an iced coffee beside it",
  },
];

/** Two prints on the desk: whichever one you pick comes to the front. */
export function Desk() {
  const [mode, setMode] = useState<Mode>("read");
  const now = modes.find((item) => item.id === mode)!;
  return (
    <section aria-label="Reading and upskilling" className="bg-[#1a2052] px-gutter py-20 text-white wide:py-28">
      <div className="mx-auto grid max-w-[78rem] items-center gap-12 wide:grid-cols-[1.15fr_1fr] wide:gap-20">
        <div className="desk-prints">
          {modes.map((item) => (
            <button key={item.id} type="button" tabIndex={-1} aria-hidden={item.id !== mode} data-front={item.id === mode} onClick={() => setMode(item.id)} className="desk-print print-photo">
              <Image src={item.src} alt={item.alt} width={1000} height={1000} sizes="(min-width: 900px) 34vw, 72vw" className="block h-auto w-full" />
            </button>
          ))}
        </div>
        <div>
          <div role="group" aria-label="Reading or upskilling" className="inline-flex rounded-full bg-white/12 p-1">
            {modes.map((item) => (
              <button key={item.id} type="button" aria-pressed={item.id === mode} onClick={() => setMode(item.id)}
                className="min-h-11 cursor-pointer rounded-full px-6 font-medium aria-pressed:bg-white aria-pressed:text-ink">{item.button}</button>
            ))}
          </div>
          <div aria-live="polite" className="mt-7 wide:min-h-[12rem]">
            <h3 className="display heading">{now.title}</h3>
            <p className="mt-4 max-w-[30rem] text-[1.0625rem] leading-relaxed text-white/90">{now.text}</p>
            {mode === "learn" && <Link href="#ai-projects" className="link mt-3 inline-flex min-h-11 items-center font-medium">Try the AI projects</Link>}
          </div>
        </div>
      </div>
    </section>
  );
}
