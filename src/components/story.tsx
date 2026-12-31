"use client";

import Image from "next/image";
import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useRef, useState, type PointerEvent } from "react";
import { story } from "@/content/record";
import { useReducedMotionPreference } from "@/lib/view-store";

function Word({ text, at, span, progress }: { text: string; at: number; span: number; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [at, at + span], [0.22, 1]);
  return <motion.span style={{ opacity }}>{text} </motion.span>;
}

const trail = [
  { src: "/photo/team-room.webp", turn: -5 },
  { src: "/photo/stall.webp", turn: 4 },
  { src: "/photo/award.webp", turn: -2 },
];

export function Story() {
  const line = useRef<HTMLParagraphElement>(null);
  const still = useReducedMotionPreference();
  const { scrollYProgress } = useScroll({ target: line, offset: ["start 0.85", "end 0.45"] });
  const words = story.line.split(" ");

  // Photos from the job follow the pointer across the sentence, one after another.
  const [shown, setShown] = useState(false);
  const [photo, setPhoto] = useState(0);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smooth = { stiffness: 220, damping: 26 };
  const left = useSpring(x, smooth);
  const top = useSpring(y, smooth);
  const from = useRef({ x: 0, y: 0 });
  const follow = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || still) return;
    const box = event.currentTarget.getBoundingClientRect();
    const at = { x: event.clientX - box.left, y: event.clientY - box.top };
    x.set(at.x + 36);
    y.set(at.y + 28);
    if (!shown) {
      left.jump(at.x + 36);
      top.jump(at.y + 28);
      from.current = at;
      setShown(true);
    } else if (Math.hypot(at.x - from.current.x, at.y - from.current.y) > 240) {
      from.current = at;
      setPhoto((now) => (now + 1) % trail.length);
    }
  };

  return (
    <section id="story" aria-label="My story" className="relative z-10 px-gutter pb-28 pt-28 text-ink wide:pb-36 wide:pt-40">
      <div className="mx-auto max-w-[82rem]">
        <div className="relative" onPointerMove={follow} onPointerLeave={() => setShown(false)}>
          <p ref={line} className="display max-w-[31ch] text-[clamp(1.6rem,3.1vw,2.9rem)] leading-[1.22]">
            {still
              ? story.line
              : words.map((word, i) => (
                  <Word key={i} text={word} at={i / (words.length + 3)} span={3 / (words.length + 3)} progress={scrollYProgress} />
                ))}
          </p>
          <motion.div aria-hidden className="pointer-events-none absolute left-0 top-0 z-10 w-72" style={{ x: left, y: top }}
            initial={false} animate={{ opacity: shown ? 1 : 0, scale: shown ? 1 : 0.7, rotate: trail[photo].turn }}>
            {trail.map((item, i) => (
              <Image key={item.src} src={item.src} alt="" width={576} height={400} sizes="18rem"
                className={`print-photo absolute h-48 w-72 object-cover ${i === photo ? "" : "invisible"}`} />
            ))}
          </motion.div>
        </div>

        <div className="mt-20 grid items-center gap-14 wide:grid-cols-[1fr_1.1fr] wide:gap-24">
          <figure className="print-photo -rotate-2 !pb-0">
            <Image src="/photo/award.webp" width={1000} height={755} sizes="(min-width: 900px) 48vw, 92vw"
              alt="Lalith holding an award next to a colleague, in front of a screen reading Star Performer, Lalith Thota" className="w-full" />
            <figcaption className="italic-serif px-2 pb-3 pt-3 text-[1.125rem] leading-none">Star Performer, one of three times</figcaption>
          </figure>
          <div className="max-w-[36rem] space-y-4 leading-[1.7]">
            {story.bio.map((text) => <p key={text}>{text}</p>)}
          </div>
        </div>
      </div>
    </section>
  );
}
