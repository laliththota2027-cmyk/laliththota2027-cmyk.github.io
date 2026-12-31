"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { person, roleById, roles, type LensId } from "@/content/profile";
import { Fizz } from "./fizz";
import { RoleLink } from "./pour";

export function Contact({ initial = "founder" }: { initial?: LensId }) {
  const [id, setId] = useState<LensId>(initial);
  const [text, setText] = useState("");
  const role = roleById(id);
  const others = roles.filter((item) => item.id !== id);
  const send = `mailto:${person.email}?subject=${encodeURIComponent(`${role.short} role: let's talk`)}&body=${encodeURIComponent(text)}`;

  return (
    <section id="contact" aria-label="Contact" className="pool relative overflow-hidden px-gutter py-24 text-white wide:py-32" style={{ "--tone": role.color, "--shade": role.deep } as CSSProperties}>
      <Fizz count={90} />
      <div className="relative mx-auto grid max-w-[82rem] items-center gap-14 wide:grid-cols-[1.1fr_1fr] wide:gap-20">
        <div>
          <h2 className="display text-[clamp(2.1rem,3.9vw,3.6rem)] leading-[1.08]">I’m <em>open to new opportunities.</em></h2>
          <p className="mt-5 max-w-[32rem] text-[1.0625rem] leading-relaxed">I&apos;m looking for roles in the Founder&apos;s Office, People &amp; Culture and General Management. {person.available}.</p>
          <div className="mt-8 flex flex-wrap gap-x-7 gap-y-2 text-[1.0625rem] font-medium">
            <a className="link inline-flex min-h-11 items-center" href={`mailto:${person.email}`}>{person.email}</a>
            <a className="link inline-flex min-h-11 items-center" href={person.phoneLink}>{person.phone}</a>
            <a className="link inline-flex min-h-11 items-center" href={person.linkedin}>LinkedIn</a>
            <Link className="link inline-flex min-h-11 items-center" href="/resume">Résumé</Link>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            {others.map((item) => (
              <RoleLink key={item.id} role={item} className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-white/60 px-5 font-bold hover:bg-white/15">
                {item.short} profile <ArrowRight className="size-4" aria-hidden />
              </RoleLink>
            ))}
          </div>
        </div>
        <div className="rounded-[1.4rem] bg-white p-6 text-ink sm:p-9">
          <p className="text-[1.0625rem] font-bold">I&apos;m hiring for</p>
          <div role="group" aria-label="Role" className="mt-3 flex flex-wrap gap-2">
            {roles.map((item) => (
              <button key={item.id} type="button" aria-pressed={item.id === id} onClick={() => setId(item.id)}
                className="min-h-11 cursor-pointer rounded-full border-2 px-4 font-bold"
                style={item.id === id ? { background: item.color, borderColor: item.color, color: "#fff" } : { borderColor: "#0b0e1a40" }}>
                {item.short}
              </button>
            ))}
          </div>
          <label className="mt-7 block font-bold" htmlFor="message">The problem you&apos;d hand me</label>
          <textarea id="message" rows={5} value={text} onChange={(event) => setText(event.target.value)} placeholder="Everyone owns a piece of it, so nobody owns it."
            className="mt-2 w-full resize-none rounded-xl border-2 border-ink/25 p-4 text-[1.0625rem] leading-relaxed placeholder:text-ink/60" />
          <a href={send} className="mt-5 inline-flex min-h-12 items-center gap-2.5 rounded-full px-6 font-bold text-white" style={{ background: role.color }}>
            Write it in your email <ArrowRight className="size-5" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
