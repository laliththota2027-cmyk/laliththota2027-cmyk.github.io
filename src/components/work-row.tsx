"use client";

import { ArrowRight } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type FocusEvent, type ReactNode } from "react";
import { rank, presets } from "@/content/automation";
import { roleById } from "@/content/profile";
import { StallFilm } from "./case-visuals";
import { cases } from "@/content/work";
import { Monster } from "./monster";

const gone = new Set(Array.from({ length: 23 }, (_, i) => Math.floor((i * 62) / 23) + 1));

function Fields() {
  return (
    <div className="relative h-full">
      <Image src="/photo/team-room.webp" alt="Four colleagues working on laptops around a meeting table at PepsiCo" width={1600} height={802}
        sizes="(min-width: 900px) 48rem, 90vw" className="h-full w-full object-cover" draggable={false} />
      <div className="absolute bottom-4 right-4 grid w-[11.5rem] grid-cols-10 gap-1 rounded-lg bg-[#0a1257] p-3 shadow-xl" aria-hidden>
        {Array.from({ length: 62 }, (_, i) => (
          <span key={i} className={`h-2.5 rounded-[2px] ${gone.has(i) ? "field-gone" : "bg-[#8fa0ff]"}`} style={{ transitionDelay: `${(i % 11) * 25}ms` }} />
        ))}
      </div>
    </div>
  );
}

const falls = [["+12", 0, 54, "#ffd9cf"], ["−8", 0, 36, "#2a0703"], ["−8.25", 36, 37, "#2a0703"], ["−6", 73, 27, "#2a0703"]] as const;
const Falling = () => (
  <div className="flex h-full items-stretch gap-3 px-7 pb-6 pt-12" aria-hidden>
    {falls.map(([label, top, height, fill], i) => (
      <div key={label} className="relative flex-1">
        <span className="absolute inset-x-0 rounded-md transition-transform duration-500 group-hover:translate-y-2" style={{ top: `${top}%`, height: `${height}%`, background: fill, transitionDelay: `${i * 60}ms` }} />
        <span className="absolute inset-x-0 text-center font-bold" style={{ top: `calc(${top}% - 1.7rem)` }}>{label}</span>
      </div>
    ))}
  </div>
);

const top = rank(presets[0].weights).slice(0, 5);
const Ranking = () => (
  <ol className="flex h-full flex-col justify-center gap-3 px-7" aria-hidden>
    {top.map((item, i) => (
      <li key={item.name}>
        <span className="flex justify-between text-[0.9375rem] font-bold"><span>{item.name}</span><span>{item.score}</span></span>
        <span className="mt-1 block h-3 rounded-full bg-black/15"><span className="block h-full origin-left rounded-full bg-[#2b1a00] transition-transform duration-500 group-hover:scale-x-105" style={{ width: `${item.score}%`, transitionDelay: `${i * 50}ms` }} /></span>
      </li>
    ))}
  </ol>
);

interface Card { href: string; title: string; where: string; text: string; metric: string; metricLabel: string; color: string; ink?: string; wide?: boolean; art: ReactNode }
const stall = cases.find((item) => item.lens === "gm")!;
const cards: Card[] = [
  { href: "/work/route-re-engineering", title: "Route Re-engineering Process Automation", where: "PepsiCo experience", text: "I led the move from a 62-field manual sheet to one automated workflow.", metric: "5 FTEs", metricLabel: "of capacity released", color: roleById("founder").color, wide: true, art: <Fields /> },
  { href: "/work/war-of-wits-case-competition", title: "War of Wits, XLRI Jamshedpur", where: "Case competition", text: "Top finalist among 4,150+. Pickers got 21% faster, and the company lost money on it.", metric: "−₹10.25L", metricLabel: "a month, the real effect", color: roleById("hrbp").color, art: <Falling /> },
  { href: "/work/drop-shipping-project", title: "Drop-Shipping Project", where: "D2C venture, Masters' Union", text: "Décor, antiques and rare Pokémon cards, sourced, priced and sold from one stall.", metric: "₹6.5L+", metricLabel: "in revenue", color: roleById("gm").color, wide: true,
    art: (
      <div className="grid h-full grid-cols-[1.6fr_1fr] gap-1.5">
        <Image src={stall.image.src} alt={stall.image.alt} width={720} height={690} sizes="30rem" className="h-full w-full object-cover object-[50%_30%]" draggable={false} />
        <StallFilm item={stall} className="h-full w-full object-cover" />
      </div>
    ) },
  { href: "#ai-projects", title: "Gobble, a Mac app", where: "Personal AI project", text: "Shows what a meeting costs while it runs. Launched, on sale and selling.", metric: "$2.99", metricLabel: "after a free week", color: "#d9ccff", ink: "#231942", art: <Monster mood="munching" className="mx-auto h-full w-auto py-3" /> },
  { href: "/people-and-culture#try", title: "HRX, HR automation tool", where: "Personal AI project", text: "Ranks which HR process to automate first.", metric: "8", metricLabel: "factors, ranked your way", color: "#ffc53d", ink: "#2b1a00", art: <Ranking /> },
];

// Same condition as .work-scroll in the styles.
const PINNED = "(min-width: 56.25rem) and (min-height: 36rem) and (prefers-reduced-motion: no-preference)";
// How long the row is, in rem, so the page has its full height from the start and links to lower sections land right.
const LENGTH = cards.reduce((sum, card) => sum + (card.wide ? 44 : 25), (cards.length - 1) * 1.25);

export function WorkRow() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [travel, setTravel] = useState(0);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -travel]);
  const pinned = travel > 0;

  // On wide screens, scrolling down moves the row sideways. On phones it's an ordinary swipe.
  useEffect(() => {
    const list = track.current;
    if (!list) return;
    const measure = () => setTravel(window.matchMedia(PINNED).matches ? Math.max(list.scrollWidth - window.innerWidth, 0) : 0);
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  // Keep a card reached by keyboard on screen.
  const reveal = (event: FocusEvent<HTMLElement>) => {
    if (!pinned || !section.current || !event.target.matches(":focus-visible")) return;
    const card = event.target.closest("li");
    if (!card) return;
    window.scrollTo({ top: section.current.offsetTop + Math.min(Math.max(card.offsetLeft - 80, 0), travel), behavior: "instant" });
  };

  return (
    <section id="work" ref={section} aria-label="Work" className="cola work-scroll relative" style={{ "--row": `${LENGTH}rem` } as CSSProperties}>
      <div className="work-pin">
        <div className="flex items-end justify-between gap-8 px-gutter">
          <h2 className="display heading">Five things I took from messy to <em>working</em></h2>
        </div>
        <motion.ul ref={track} style={{ x: pinned ? x : 0 }} onFocus={reveal}
          className="work-row mt-10 flex gap-5 px-gutter">
          {cards.map((card) => (
            <li key={card.title} className={`shrink-0 snap-center ${card.wide ? "w-[min(86vw,44rem)]" : "w-[min(86vw,25rem)]"}`}>
              <Link href={card.href} draggable={false} className="work-card group flex h-[min(33rem,64svh)] min-h-[27rem] flex-col overflow-hidden rounded-[1.4rem]"
                style={{ background: card.color, color: card.ink ?? "#fff" }}>
                <div className="min-h-0 flex-1 overflow-hidden">{card.art}</div>
                <div className="grid grid-cols-[1fr_auto] items-end gap-x-6 p-6 sm:p-7">
                  <div>
                    <p className="text-[0.9375rem] font-semibold">{card.where}</p>
                    <h3 className="display mt-1 text-[clamp(1.3rem,1.65vw,1.65rem)] leading-[1.15]">{card.title}</h3>
                    <p className="mt-2 max-w-[27rem] leading-snug">{card.text}</p>
                    <p className="mt-3 flex flex-wrap items-baseline gap-x-2"><strong className="display text-[1.5rem]">{card.metric}</strong><span>{card.metricLabel}</span></p>
                  </div>
                  <span className="flex size-12 items-center justify-center rounded-full border-2 border-current transition-transform group-hover:translate-x-1.5"><ArrowRight className="size-5" aria-hidden /></span>
                </div>
              </Link>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
