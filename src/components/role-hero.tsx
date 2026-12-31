"use client";

import { ArrowDown } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { Role } from "@/content/profile";
import { resumeById } from "@/content/resumes";
import { useReducedMotionPreference } from "@/lib/view-store";
import { Fallback } from "./fallback";
import { Fizz } from "./fizz";

const CanView = dynamic(() => import("./can-view"), { ssr: false });

export function RoleHero({ role }: { role: Role }) {
  const still = useReducedMotionPreference();
  return (
    <section aria-label={role.label} className="pool relative overflow-hidden px-gutter pb-14 pt-28 text-white wide:flex wide:min-h-svh wide:flex-col wide:justify-between wide:pt-28"
      style={{ "--tone": role.color, "--shade": role.deep } as CSSProperties}>
      <Fizz count={80} />
      <div className="relative">
        <h1 className="display text-[10.4vw] leading-[1.02] wide:text-[min(6vw,13svh)]">
          <span className="block">{role.lines[0]}</span>
          <span className="block">{role.id === "founder" ? <em>{role.lines[1]}</em> : role.lines[1]}</span>
        </h1>
        <div className="relative mx-auto h-[30rem] max-w-[24rem] wide:absolute wide:-right-8 wide:top-[-3rem] wide:h-[86svh] wide:w-[34vw] wide:max-w-none">
          <Fallback instead={<div className="grid h-full place-items-center" aria-hidden><span className="can-slot can-slot-big"><span className="can-flat">{role.short}</span></span></div>}>
            <CanView id={role.id} still={still} />
            <p className="pointer-events-none absolute inset-x-0 bottom-1 text-center font-semibold">Drag to turn it round</p>
          </Fallback>
        </div>
      </div>
      <div className="relative mt-8 max-w-[44rem] wide:max-w-[52vw]">
        <p className="display text-[clamp(1.35rem,2vw,2rem)] leading-[1.2]">{role.headline}</p>
        <p className="mt-3 max-w-[38rem] text-[1.0625rem] leading-relaxed">{role.intro}</p>
        <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
          {role.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse justify-end border-t-2 border-white/70 pt-3">
              <dt className="mt-1.5 text-[0.9375rem] leading-snug">{stat.label}</dt>
              <dd className="display whitespace-nowrap text-[1.75rem] leading-none">{stat.value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#inside" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 font-semibold" style={{ color: role.color }}>What I bring <ArrowDown className="size-4" aria-hidden /></a>
          <Link href={`/resume/${resumeById(role.resume).slug}`} className="inline-flex min-h-12 items-center rounded-full border-2 border-white/70 px-6 font-semibold hover:bg-white/15">Résumé for this role</Link>
        </div>
      </div>
    </section>
  );
}
