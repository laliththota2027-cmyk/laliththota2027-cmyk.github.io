"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { factors, presets, rank } from "@/content/automation";
import { ease } from "@/lib/ease";

// HRX in miniature: change what matters and the order of work changes with it.
export function Reweigh() {
  const [weights, setWeights] = useState(presets[0].weights);
  const list = rank(weights);
  const chosen = presets.findIndex((preset) => preset.weights.every((weight, i) => weight === weights[i]));
  return (
    <section id="try" aria-label="HRX" className="bg-[#ffc53d] px-gutter py-24 text-[#2b1a00] wide:py-32">
      <div className="mx-auto max-w-[82rem]">
        <h2 className="display heading max-w-[24ch]">Which HR work should a machine take first?</h2>
        <p className="mt-5 max-w-[40rem] text-[1.0625rem] leading-relaxed">
          HRX is my personal AI project for HR automation. It scores each process and ranks what to automate first. Tell it what matters to you, and watch the order change.
        </p>
        <div className="mt-12 grid gap-12 wide:grid-cols-2 wide:gap-20">
          <div>
            <div role="group" aria-label="Starting points" className="flex flex-wrap gap-2">
              {presets.map((preset, i) => (
                <button key={preset.name} type="button" aria-pressed={chosen === i} onClick={() => setWeights(preset.weights)}
                  className="min-h-11 cursor-pointer rounded-full border-2 border-[#2b1a00] px-4 font-bold aria-pressed:bg-[#2b1a00] aria-pressed:text-[#ffc53d]">
                  {preset.name}
                </button>
              ))}
            </div>
            <div className="mt-6">
              {factors.map((factor, i) => (
                <label key={factor.key} className="grid min-h-11 grid-cols-[1fr_1fr_2rem] items-center gap-4 font-semibold sm:grid-cols-[13rem_1fr_2rem]">
                  <span className="leading-tight">{factor.label}</span>
                  <input type="range" min={0} max={50} step={5} value={weights[i]} className="h-11 w-full cursor-pointer accent-[#2b1a00]"
                    onChange={(event) => setWeights(weights.map((weight, at) => (at === i ? Number(event.target.value) : weight)))} />
                  <span className="text-right tabular-nums">{weights[i]}</span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <ol className="space-y-2.5">
              {list.map((item, i) => (
                <motion.li key={item.name} layout transition={{ duration: 0.45, ease }}
                  className={`relative overflow-hidden rounded-xl ${i === 0 ? "bg-[#2b1a00]/25" : "bg-[#2b1a00]/10"}`}>
                  <span className="absolute inset-0 origin-left bg-white/55 transition-transform duration-500 motion-reduce:transition-none" style={{ transform: `scaleX(${item.score / 100})` }} aria-hidden />
                  <span className="relative flex items-center justify-between px-4 py-3 text-[1.0625rem] font-bold">
                    <span>{i + 1}. {item.name}</span><span className="tabular-nums">{item.score}</span>
                  </span>
                </motion.li>
              ))}
            </ol>
            <p className="mt-5 text-[0.9375rem]">Made-up sample data, scored out of 100. A tool for starting the conversation; people still decide.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
