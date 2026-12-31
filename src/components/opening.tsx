"use client";

import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { person, roleById, roles, type LensId } from "@/content/profile";
import { showRole, useReducedMotionPreference, useRole } from "@/lib/view-store";
import { Fallback } from "./fallback";
import { Fizz } from "./fizz";
import { RoleLink } from "./pour";
import { Story } from "./story";
import { ease } from "@/lib/ease";

const Wall = dynamic(() => import("./wall"), { ssr: false });

const layer = (depth: number) => ({ "--depth": depth }) as CSSProperties;

function Cans() {
  const look = (id: LensId, element: HTMLElement) => {
    const box = element.getBoundingClientRect();
    showRole(id, { x: box.left + box.width / 2, y: box.top + box.height / 2 });
  };
  return (
    <nav id="roles" aria-label="My profile for each role" className="cans pointer-events-none z-20">
      <p className="mb-6 text-[1rem] font-medium max-wide:text-center">Hiring for one of these? Open a can.</p>
      <ul className="flex justify-center gap-[clamp(0.6rem,0.9vw,1rem)] wide:justify-start">
        {roles.map((role) => (
          <li key={role.id}>
            <RoleLink role={role} className="can-link pointer-events-auto block text-center" aria-label={`${role.label}: open my full profile`}
              onPointerEnter={(event) => event.pointerType === "mouse" && look(role.id, event.currentTarget)}
              onFocus={(event) => look(role.id, event.currentTarget)}>
              <span data-can={role.id} className="can-slot" style={{ "--tone": role.color, "--shade": role.deep } as CSSProperties}>
                <span className="can-flat" aria-hidden>{role.short}</span>
              </span>
              <span className="can-name mx-auto mt-3 block max-w-[7.8rem] text-[0.875rem] font-semibold leading-tight">{role.label}</span>
              <span className="can-covers mx-auto mt-1 block max-w-[7.4rem] text-[0.8125rem] leading-tight max-wide:hidden">{role.covers}</span>
            </RoleLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Panel() {
  const active = useRole();
  const role = active && roleById(active);
  return (
    <div className="panel z-20" aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={active ?? "all"} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.24, ease }}>
          {role ? (
            <>
              <p className="display text-[clamp(1.35rem,1.7vw,1.75rem)] leading-[1.12]">{role.label}</p>
              <p className="mt-2 leading-snug">{role.headline}</p>
              <ul className="mt-4 border-t-2 border-white">
                {role.skills.slice(0, 5).map((skill) => (
                  <li key={skill.name} className="flex items-baseline justify-between gap-4 border-b border-white/35 py-[0.45rem] text-[0.9375rem]">
                    <span>{skill.name}</span>
                    <span className="shrink-0 font-semibold tabular-nums">{skill.value}</span>
                  </li>
                ))}
              </ul>
              <RoleLink role={role} className="pointer-events-auto mt-4 inline-flex min-h-11 items-center gap-2.5 rounded-full bg-white px-5 font-semibold" style={{ color: role.color }}>
                Open the full profile <ArrowRight className="size-4" aria-hidden />
              </RoleLink>
            </>
          ) : (
            <>
              <p className="display text-[clamp(1.45rem,1.85vw,2rem)] leading-[1.15]">I turn strategy into systems people <em>actually use.</em></p>
              <p className="mt-3 max-w-[24rem] leading-relaxed">
                Nearly three years inside PepsiCo&apos;s global people operations. Now at Masters&apos; Union.
              </p>
              <p className="mt-4 flex items-center gap-2.5 font-semibold"><span className="size-2.5 rounded-full bg-[#5fe08f]" aria-hidden />{person.status}</p>
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function Opening() {
  const still = useReducedMotionPreference();
  const active = useRole();
  const hero = useRef<HTMLElement>(null);
  const [awake, setAwake] = useState(false);
  const [ready, setReady] = useState(false);

  // The words, the photo and the links come first. The 3D wall starts once the browser has a moment.
  useEffect(() => {
    if (!("requestIdleCallback" in window)) {
      const timer = setTimeout(() => setAwake(true), 200);
      return () => clearTimeout(timer);
    }
    const idle = requestIdleCallback(() => setAwake(true), { timeout: 1500 });
    return () => cancelIdleCallback(idle);
  }, []);

  // Set on the hero alone, and only while it's on screen, so moving the mouse never restyles the rest of the page.
  useEffect(() => {
    const point = (event: PointerEvent) => {
      const section = hero.current;
      if (!section || event.pointerType !== "mouse" || window.scrollY > window.innerHeight) return;
      section.style.setProperty("--mx", ((event.clientX / window.innerWidth) * 2 - 1).toFixed(3));
      section.style.setProperty("--my", ((event.clientY / window.innerHeight) * 2 - 1).toFixed(3));
    };
    window.addEventListener("pointermove", point, { passive: true });
    return () => {
      window.removeEventListener("pointermove", point);
      showRole(null);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="stage relative" data-solid={ready} style={{ "--lens": (active ? roleById(active) : roles[0]).color } as CSSProperties}>
        <div className="absolute inset-0">
          <div className="sticky top-0 h-svh overflow-hidden">
            <div className="mosaic" aria-hidden />
            <Fallback>{awake && <Wall hero={hero} still={still} onReady={() => setReady(true)} />}</Fallback>
          </div>
        </div>

        <section ref={hero} aria-label="Lalith Thota" className="hero pointer-events-none relative z-10 min-h-svh text-white">
          <div className="top-shade" aria-hidden />
          <div className="side-shade" aria-hidden />
          <Fizz count={46} />
          <h1 className="name layer display" style={layer(-10)}>{person.name.split(" ").map((word) => <span key={word}>{word} </span>)}</h1>
          <div className="portrait layer" style={layer(16)}>
            <Image src="/photo/lalith.webp" alt="Lalith Thota, smiling, in a light blue hoodie" width={694} height={915}
              priority sizes="(min-width: 900px) 62vh, 80vw" className="h-full w-auto max-w-none select-none" draggable={false} />
            <span className="portrait-tint" aria-hidden />
          </div>
          <div className="hero-shade" aria-hidden />
          <Cans />
          <Panel />
        </section>

        <Story />
      </div>
    </MotionConfig>
  );
}
