"use client";

import { ArrowRight, Check, Copy } from "lucide-react";
import Link from "next/link";
import { useRef, useState, type CSSProperties, type FormEvent } from "react";
import { person, roleById, roles, type LensId } from "@/content/profile";
import { Fizz } from "./fizz";
import { OutsideLink } from "./outside-link";
import { RoleLink } from "./pour";

const SHORTEST = 10;
// Email apps start cutting links off a little above this.
const LONGEST = 1500;

export function Contact({ initial = "founder" }: { initial?: LensId }) {
  const [id, setId] = useState<LensId>(initial);
  const [text, setText] = useState("");
  const [state, setState] = useState<"writing" | "short" | "sent">("writing");
  const [copied, setCopied] = useState<"no" | "yes" | "failed">("no");
  const message = useRef<HTMLTextAreaElement>(null);
  const role = roleById(id);
  const others = roles.filter((item) => item.id !== id);

  const write = (next: string) => {
    setText(next);
    // Clear the error as soon as it's fixed, but never nag while someone is still typing.
    if (state === "sent" || next.trim().length >= SHORTEST) setState("writing");
    setCopied("no");
  };
  // There's no server behind this page, so the visitor's own email app does the sending.
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (text.trim().length < SHORTEST) {
      setState("short");
      message.current?.focus();
      return;
    }
    setState("sent");
    window.location.href = `mailto:${person.email}?subject=${encodeURIComponent(`${role.short} role: let's talk`)}&body=${encodeURIComponent(text.trim())}`;
  };
  const copy = () =>
    navigator.clipboard.writeText(text.trim()).then(() => setCopied("yes"), () => setCopied("failed"));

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
            <OutsideLink className="link inline-flex min-h-11 items-center" href={person.linkedin}>LinkedIn</OutsideLink>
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
        <form onSubmit={submit} noValidate aria-label="Write to me" className="rounded-[1.4rem] bg-white p-6 text-ink sm:p-9">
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
          <textarea ref={message} id="message" rows={5} required maxLength={LONGEST} value={text} onChange={(event) => write(event.target.value)}
            aria-invalid={state === "short"} aria-describedby="message-note" placeholder="Everyone owns a piece of it, so nobody owns it."
            className="mt-2 w-full resize-none rounded-xl border-2 border-ink/55 p-4 text-[1.0625rem] leading-relaxed placeholder:text-ink/65 aria-invalid:border-[#c22a12]" />
          <p id="message-note" role="status" className={`mt-1 min-h-[1.5rem] text-[0.9375rem] ${state === "short" ? "font-semibold text-[#a8321c]" : "text-ink/75"}`}>
            {state === "short" ? "Write a line or two first, so I know what you need."
              : state === "sent" ? `Your email app should now be open with this message. If it isn’t, copy it and write to ${person.email}.`
              : text.length > LONGEST - 200 ? `${LONGEST - text.length} characters left` : ""}
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="submit" className="inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-full px-6 font-bold text-white" style={{ background: role.color }}>
              Write it in your email <ArrowRight className="size-5" aria-hidden />
            </button>
            {state === "sent" && (
              <button type="button" onClick={copy} className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full border-2 border-ink/55 px-5 font-bold">
                {copied === "yes" ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
                <span aria-live="polite">{copied === "yes" ? "Copied" : copied === "failed" ? "Couldn’t copy, select it above" : "Copy message"}</span>
              </button>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
