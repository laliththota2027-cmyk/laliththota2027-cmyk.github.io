"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Monster, type Mood } from "./monster";
import { OutsideLink } from "./outside-link";

const treats = [["coffee", "coffees", 5], ["burrito", "burritos", 12], ["pizza", "pizzas", 15]] as const;
const moods: [number, Mood, string][] = [
  [0, "napping", "Zzz. No meeting running."],
  [30, "munching", "Nom nom. Just getting started."],
  [90, "uneasy", "Those coins are adding up."],
  [180, "sweating", "Is this still on topic?"],
  [Infinity, "fainted", "Way over budget."],
];
const button = "gobble-button min-h-11 cursor-pointer px-5 font-bold";

export function Gobble() {
  const [people, setPeople] = useState(8);
  const [rate, setRate] = useState(60);
  const [running, setRunning] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [saved, setSaved] = useState<number | null>(null);
  const booked = 30 * 60;

  // The demo runs a minute of meeting every second.
  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setSeconds((now) => now + 6), 100);
    return () => clearInterval(timer);
  }, [running]);

  const perSecond = (people * rate) / 3600;
  const cost = seconds * perSecond;
  const [, base, words] = seconds ? moods.slice(1).find(([limit]) => cost < limit)! : moods[0];
  const mood: Mood = saved !== null ? "party" : base;
  const [one, many, price] = [...treats].reverse().find(([, , each]) => cost >= each * 2) ?? treats[0];
  const count = Math.floor(cost / price);

  const start = () => {
    setSaved(null);
    if (!running && saved !== null) setSeconds(0);
    setRunning(!running);
  };
  const end = () => {
    setRunning(false);
    setSaved(Math.max(booked - seconds, 0) * perSecond);
  };

  const field = "grid min-h-11 grid-cols-[7.5rem_1fr_3rem] items-center gap-3 text-[0.9375rem] font-semibold";
  return (
    <section id="gobble" aria-label="Gobble" className="gobble relative overflow-hidden px-gutter py-24 wide:py-32">
      <div className="mx-auto grid max-w-[82rem] items-center gap-14 wide:grid-cols-[1fr_0.95fr] wide:gap-20">
        <div>
          <p className="gobble-tag inline-block -rotate-2 px-4 py-1.5 font-bold">Personal AI project, on sale and selling</p>
          <h2 className="display heading mt-6">
            Gobble, the Mac app that eats your{" "}<span className="gobble-mark">meeting budget.</span>
          </h2>
          <p className="mt-5 max-w-[34rem] text-[1.0625rem] leading-relaxed">
            Everyone says meetings are expensive. Nobody sees the bill. Gobble lives in the Mac menu bar, reads your calendar and shows the cost while you&apos;re still talking.
          </p>
          <dl className="mt-8 grid max-w-[34rem] grid-cols-3 gap-4">
            {[["Problem", "The cost of a meeting is invisible"], ["Decision", "Make it funny, so people keep it on"], ["Shipped", "$2.99 once, after a free week"]].map(([term, text]) => (
              <div key={term} className="border-t-[3px] border-[#231942] pt-3">
                <dt className="font-bold">{term}</dt>
                <dd className="mt-1 text-[0.9375rem] leading-snug">{text}</dd>
              </div>
            ))}
          </dl>
          <OutsideLink href="https://getgobble.live" className={`${button} mt-9 inline-flex items-center gap-2 bg-[#231942] text-white`}>
            See Gobble live <ArrowUpRight className="size-5" aria-hidden />
          </OutsideLink>
        </div>

        <div className="gobble-card relative">
          <div className="flex items-center justify-between rounded-t-[1.1rem] bg-[#231942] px-5 py-3 text-[0.9375rem] font-semibold text-white">
            <span>Weekly sync, 30 min</span>
            <span className="rounded-full bg-[#f9c74f] px-3 py-0.5 font-bold tabular-nums text-[#231942]">${cost.toFixed(2)}</span>
          </div>
          <div className="px-5 pb-6 sm:px-8">
            <div className="relative">
              <Monster mood={mood} size={1 + Math.min(cost / 700, 0.28)} className="mx-auto h-60 w-auto pt-3" />
              <p aria-live="polite" className="text-center text-[1.0625rem] font-bold">
                {saved !== null ? (saved > 0 ? `Ended early! You kept $${saved.toFixed(0)}.` : "Finally over.") : words}
              </p>
              {saved !== null && saved > 0 && <span className="confetti" aria-hidden>{Array.from({ length: 26 }, (_, i) => <i key={i} style={{ "--i": i } as React.CSSProperties} />)}</span>}
            </div>
            <div className="mt-5 flex items-end justify-between border-y-2 border-dashed border-[#231942]/40 py-3">
              <span className="text-[0.9375rem] font-semibold">{Math.floor(seconds / 60)} min in{count > 0 && `, that's ${count} ${count === 1 ? one : many}`}</span>
              <span className="display text-[2.4rem] leading-none tabular-nums text-[#b8391f]">${cost.toFixed(0)}</span>
            </div>
            <div className="mt-3">
              <label className={field}>
                <span>In the room</span>
                <input type="range" min={2} max={30} value={people} onChange={(event) => setPeople(Number(event.target.value))} className="range h-11 w-full cursor-pointer accent-[#231942]" />
                <span className="text-right tabular-nums">{people}</span>
              </label>
              <label className={field}>
                <span>Hourly rate</span>
                <input type="range" min={10} max={200} step={5} value={rate} onChange={(event) => setRate(Number(event.target.value))} className="range h-11 w-full cursor-pointer accent-[#231942]" />
                <span className="text-right tabular-nums">${rate}</span>
              </label>
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              <button type="button" onClick={start} className={`${button} bg-[#f9c74f]`}>{running ? "Pause" : saved !== null ? "Meet again" : seconds ? "Resume" : "Start the meeting"}</button>
              {seconds > 0 && saved === null && <button type="button" onClick={end} className={`${button} bg-white`}>End early</button>}
            </div>
            <p className="mt-4 text-[0.875rem]">A small copy of the app. Here, one second is a minute.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
