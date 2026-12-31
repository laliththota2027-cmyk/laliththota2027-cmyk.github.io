"use client";

import { useState } from "react";
import { motion } from "motion/react";
import type { Case } from "@/content/work";
import { Film } from "./film";
import { ease } from "@/lib/ease";

const stages = [
  { label: "Old sheet", text: "62 fields, typed by hand." },
  { label: "Rebuilt", text: "39 fields. The other 23 are gone." },
  { label: "Enter an ID", text: "Name, title, status, seniority date, email and phone fill themselves." },
];
// Spread the 23 removed fields through the sheet rather than chopping off the end.
const removed = new Set(Array.from({ length: 23 }, (_, i) => Math.floor((i * 62) / 23) + 1));
const automatic = new Set(Array.from({ length: 62 }, (_, i) => i).filter((i) => !removed.has(i)).slice(1, 7));

export function FieldGrid() {
  const [stage, setStage] = useState(0);
  return (
    <div className="flex h-full flex-col justify-between gap-6 rounded-2xl bg-[#12172b] p-5 text-white sm:p-7">
      <div className="grid grid-cols-10 gap-1.5 sm:gap-2" aria-hidden>
        {Array.from({ length: 62 }, (_, i) => {
          const gone = stage > 0 && removed.has(i);
          const auto = stage === 2 && automatic.has(i);
          return (
            <motion.span key={i} initial={false} className="h-7 rounded-[0.3rem] sm:h-9"
              animate={{ opacity: gone ? 0 : 1, scale: gone ? 0.3 : 1, y: gone ? 26 : 0, backgroundColor: auto ? "#ffffff" : stage === 0 ? "#5b6484" : "#4f66ff" }}
              transition={{ duration: 0.5, delay: (i % 13) * 0.02, ease }} />
          );
        })}
      </div>
      <div>
        <p aria-live="polite" className="min-h-[2.8em] text-lg font-semibold leading-snug">{stages[stage].text}</p>
        <div role="group" aria-label="Show the form" className="mt-3 flex flex-wrap gap-2">
          {stages.map((item, i) => (
            <button key={item.label} type="button" aria-pressed={stage === i} onClick={() => setStage(i)}
              className="min-h-11 cursor-pointer rounded-full border border-white/40 px-4 text-[0.9375rem] font-semibold aria-pressed:border-white aria-pressed:bg-white aria-pressed:text-ink">
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

const bridge = [
  { label: "Extra orders", value: 12 },
  { label: "Higher incentives", value: -8 },
  { label: "More complaints", value: -8.25 },
  { label: "More leavers", value: -6 },
  { label: "Net, every month", value: -10.25, total: true },
];

export function Bridge() {
  const top = 12, span = 22.25;
  const starts = bridge.map((_, i) => bridge.slice(0, i).reduce((sum, step) => sum + step.value, 0));
  const bars = bridge.map((step, i) => {
    const start = step.total ? 0 : starts[i];
    const end = start + step.value;
    return { ...step, high: Math.max(start, end), low: Math.min(start, end) };
  });
  return (
    <figure className="flex h-full flex-col justify-between gap-6 rounded-2xl bg-[#26120f] p-5 text-white sm:p-7">
      <figcaption className="text-lg font-semibold leading-snug">What the speed score did each month, in ₹ lakh</figcaption>
      <ol className="grid grid-cols-5 gap-2 sm:gap-3">
        {bars.map((bar, i) => (
          <li key={bar.label} className="flex flex-col">
            <div className="relative h-52 sm:h-64">
              <span className="absolute inset-x-0 border-t border-white/30" style={{ top: `${(top / span) * 90 + 8}%` }} aria-hidden />
              <motion.span initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: i * 0.14, ease }}
                className="absolute inset-x-0 rounded-[0.3rem]"
                style={{
                  top: `${((top - bar.high) / span) * 90 + 8}%`, height: `${((bar.high - bar.low) / span) * 90}%`,
                  background: bar.total ? "#fff" : bar.value > 0 ? "#5fc79a" : "#ef6a50", transformOrigin: bar.value > 0 ? "bottom" : "top",
                }} />
              <span className="absolute inset-x-0 text-center text-[0.875rem] font-bold tabular-nums sm:text-base"
                style={{ top: `calc(${((top - bar.high) / span) * 90 + 8}% - 1.5rem)` }}>
                {bar.value > 0 ? "+" : "−"}{Math.abs(bar.value)}
              </span>
            </div>
            <span className="mt-2 text-[0.8125rem] leading-tight text-white/85">{bar.label}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

export function StallFilm({ item, className }: { item: Case; className?: string }) {
  return <Film src={item.video!} poster="/photo/stall-film.webp" label="Two people setting up and pricing products at the stall" className={className} />;
}
