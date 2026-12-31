"use client";

import { useState } from "react";
import { Gobble } from "./gobble";
import { Reweigh } from "./reweigh";

const projects = [
  { name: "Gobble", what: "Mac app for meeting costs", color: "#efe8ff", ink: "#231942" },
  { name: "HRX", what: "HR automation tool", color: "#ffc53d", ink: "#2b1a00" },
];

/** The two things Lalith built on his own, both usable on the page. */
export function AiProjects() {
  const [open, setOpen] = useState(0);
  return (
    <section id="ai-projects" aria-label="AI projects" className="bg-ink text-white">
      <div className="mx-auto flex max-w-[92rem] flex-wrap items-end justify-between gap-x-12 gap-y-7 px-gutter pt-16 wide:pt-20">
        <div className="pb-2 wide:pb-8">
          <h2 className="display heading">AI projects <em>I built on my own</em></h2>
          <p className="mt-3 max-w-[36rem] leading-relaxed text-white/85">Two working products, from the idea to the build. Try both here.</p>
        </div>
        <div role="group" aria-label="Choose a project" className="flex gap-2">
          {projects.map((project, i) => (
            <button key={project.name} type="button" aria-pressed={open === i} onClick={() => setOpen(i)} className="project-tab"
              style={open === i ? { background: project.color, color: project.ink } : undefined}>
              <span className="display block text-[1.25rem] leading-tight">{project.name}</span>
              <span className="block text-[0.875rem]">{project.what}</span>
            </button>
          ))}
        </div>
      </div>
      {open === 0 ? <Gobble /> : <Reweigh />}
    </section>
  );
}
