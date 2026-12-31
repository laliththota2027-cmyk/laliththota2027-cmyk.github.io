"use client";

import Image from "next/image";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef, type ReactNode } from "react";
import { useReducedMotionPreference } from "@/lib/view-store";
import { Film } from "./film";

// The rider, drawn from the photos, with the visor left open so the road shows through it.
const VISOR = "M330 418 C420 398 580 398 670 418 C704 426 716 452 712 500 C708 556 690 582 652 590 C560 604 440 604 348 590 C310 582 292 556 288 500 C284 452 296 426 330 418 Z";

function Rider({ scale }: { scale: MotionValue<number> }) {
  const rider = useRef<SVGGElement>(null);
  // Grown inside the drawing, from the middle of the visor, so it stays sharp however close it gets.
  const grow = (by: number) => `translate(500 500) scale(${by}) translate(-500 -498)`;
  useMotionValueEvent(scale, "change", (by) => rider.current?.setAttribute("transform", grow(by)));
  return (
    <svg viewBox="140 0 720 1000" className="absolute inset-0 size-full" aria-hidden>
      <g ref={rider} transform={grow(1)}>
      <path fillRule="evenodd" fill="#ffd9b8" d={`M-1400 -800 V2000 H2400 V-800 Z ${VISOR}`} />
      <path d="M60 2400 C70 960 200 880 380 838 L620 838 C800 880 930 960 940 2400 Z" fill="#cbab7c" />
      <path d="M500 900 V2400" stroke="#8d7148" strokeWidth="8" />
      <path d="M238 884 L318 856 L340 2400 H206 Z M762 884 L682 856 L660 2400 H794 Z" fill="#1f9ad6" />
      <path d="M420 720 H580 V880 L500 930 L420 880 Z" fill="#9a6442" />
      <path d="M392 800 L500 926 L426 990 L352 846 Z M608 800 L500 926 L574 990 L648 846 Z" fill="#e79a9c" />
      <path d="M322 594 H678 V664 C678 772 598 832 500 832 C402 832 322 772 322 664 Z" fill="#b67a52" />
      <path d="M322 610 C340 650 372 668 412 660 C456 640 544 640 588 660 C628 668 660 650 678 610 V680 C678 790 598 850 500 850 C402 850 322 790 322 680 Z" fill="#1c1412" />
      <path d="M452 700 Q500 736 548 700 Q500 716 452 700 Z" fill="#f4ded0" />
      <path d="M250 606 H330 V742 C296 744 268 726 262 690 Z M750 606 H670 V742 C704 744 732 726 738 690 Z" fill="#181a22" />
      <path fillRule="evenodd" fill="#ef5b25" d={`M236 640 C214 400 296 178 500 178 C704 178 786 400 764 640 C738 662 706 662 690 628 C600 642 400 642 310 628 C294 662 262 662 236 640 Z ${VISOR}`} />
      <path d="M318 352 C360 262 420 224 500 220" fill="none" stroke="#ffb08a" strokeWidth="18" strokeLinecap="round" />
      <path d={VISOR} fill="none" stroke="#2a1410" strokeWidth="13" />
      <path d="M346 446 C430 430 520 428 560 430 L470 578 C410 576 370 572 350 566 C318 556 312 470 346 446 Z" fill="#fff" fillOpacity="0.2" />
      </g>
    </svg>
  );
}

function Print({ progress, at, className, caption, children }: { progress: MotionValue<number>; at: number; className: string; caption: string; children: ReactNode }) {
  const y = useTransform(progress, [at, at + 0.2], ["115svh", "0svh"]);
  const still = useReducedMotionPreference();
  return (
    <motion.figure className={`ride-print print-photo ${className}`} style={{ y: still ? 0 : y }}>
      {children}
      <figcaption className="italic-serif px-1 py-2 text-[1rem] leading-tight wide:text-[1.125rem]">{caption}</figcaption>
    </motion.figure>
  );
}

/** Scrolling takes you in through the visor, and out onto the road. */
export function Ride() {
  const section = useRef<HTMLElement>(null);
  const still = useReducedMotionPreference();
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const scale = useTransform(scrollYProgress, [0, 0.12, 0.26, 0.4], [1, 1.3, 3, 9]);
  const visibility = useTransform(scrollYProgress, (now) => (now >= 0.4 ? "hidden" : "visible"));
  const title = useTransform(scrollYProgress, [0.03, 0.14], [1, 0]);
  const road = useTransform(scrollYProgress, [0, 0.45], [1.3, 1]);
  const words = useTransform(scrollYProgress, [0.36, 0.46], [0, 1]);

  return (
    <section ref={section} aria-label="Solo travel" className="ride relative" data-still={still}>
      {still && <h2 className="display heading paper px-gutter py-14">Who I am <em>beyond the résumé</em></h2>}
      <div className="ride-stage">
        <motion.div className="absolute inset-0" style={{ scale: still ? 1 : road }}>
          <Image src="/photo/hills.webp" alt="A road winding through misty green tea hills at Pallivasal, Kerala" fill sizes="100vw" className="object-cover object-[60%_50%]" />
        </motion.div>
        <div className="ride-shade" aria-hidden />

        <motion.div className="absolute inset-x-0 top-[9svh] px-gutter text-white" style={{ opacity: still ? 1 : words }}>
          <div className="mx-auto max-w-[82rem]">
            <h3 className="display text-[clamp(1.75rem,3.4vw,3.1rem)] leading-[1.1]">I travel <em>solo.</em></h3>
            <p className="mt-2 max-w-[34rem] text-[1.0625rem] leading-relaxed">Pallivasal, Kerala, at 3:50 in the afternoon. My caption that day was one word: “Heaven?”</p>
          </div>
        </motion.div>

        <Print progress={scrollYProgress} at={0.44} className="ride-one" caption="On the bike, in the hills">
          <Image src="/photo/bike.webp" alt="Lalith on a blue motorcycle in an orange helmet and sunglasses, with a blue backpack and forested hills behind" width={564} height={870} sizes="(min-width: 900px) 20vw, 42vw" />
        </Print>
        <Print progress={scrollYProgress} at={0.53} className="ride-two" caption="Five seconds of the ride">
          <Film src="/video/ride.mp4" poster="/photo/ride.webp" label="Lalith filming himself while riding past palm trees in an orange helmet" />
        </Print>
        <Print progress={scrollYProgress} at={0.62} className="ride-three" caption="Some days, four wheels">
          <Image src="/photo/drive.webp" alt="Lalith at the steering wheel, seen from the back seat, with trees passing outside" width={1000} height={1017} sizes="(min-width: 900px) 20vw, 42vw" />
        </Print>
        <Print progress={scrollYProgress} at={0.71} className="ride-four" caption="Curlies, Goa">
          <Image src="/photo/goa.webp" alt="Lalith standing by the wooden Curlies sign with the sea behind" width={1000} height={1058} sizes="(min-width: 900px) 20vw, 42vw" />
        </Print>

        {!still && <motion.div className="pointer-events-none absolute inset-0" style={{ visibility }}><Rider scale={scale} /></motion.div>}
        <motion.div className="ride-title" style={{ opacity: still ? 1 : title }}>
          <h2 className="display text-[clamp(2rem,4vw,3.6rem)] leading-[1.08]">Who I am <em>beyond the résumé</em></h2>
          {!still && <p className="mt-3 text-[1.0625rem]">Keep scrolling. You&apos;re riding with me.</p>}
        </motion.div>
      </div>
    </section>
  );
}
