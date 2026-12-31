"use client";

import { ArrowRight, ArrowUp } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type CSSProperties, type FormEvent } from "react";
import { answerById, answers, findAnswer, type Answer } from "@/content/ask";
import { person } from "@/content/profile";

const SHOWN = 6;

/** The first questions an interviewer has, answered by Lalith before the interview. */
export function Ask() {
  const [now, setNow] = useState<{ question: string; answer?: Answer; turn: number }>({ question: answers[0].q, answer: answers[0], turn: 0 });
  const [asked, setAsked] = useState<string[]>([answers[0].id]);
  const [text, setText] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);

  const say = (question: string, answer?: Answer) => {
    setNow({ question, answer, turn: now.turn + 1 });
    if (answer && !asked.includes(answer.id)) setAsked([...asked, answer.id]);
  };
  // The question you press leaves the list, and on a phone the answer is above it: go to the answer.
  const pick = (item: Answer) => {
    say(item.q, item);
    const title = heading.current;
    title?.focus({ preventScroll: true });
    if (title && title.getBoundingClientRect().top < 0) title.scrollIntoView({ block: "start" });
  };
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const question = text.trim();
    if (!question) return;
    say(question, findAnswer(question));
    setText("");
  };

  const { answer, question } = now;
  const said = answer?.a ?? "I haven’t written an answer to that one yet. Send it to me and I’ll reply myself, or pick one of the questions below.";
  const link = answer ? answer.link : { href: `mailto:${person.email}?subject=${encodeURIComponent("A question for you")}&body=${encodeURIComponent(question)}`, text: "Email me this question" };

  // What usually comes next, then whatever hasn't been asked yet.
  const fresh = answers.filter((item) => item.id !== answer?.id && !asked.includes(item.id));
  const follow = (answer?.next ?? []).map(answerById).filter((item) => fresh.includes(item));
  const chips = [...new Set([...follow, ...fresh, ...answers.filter((item) => item.id !== answer?.id)])].slice(0, SHOWN);

  return (
    <section id="ask" aria-labelledby="ask-title" className="ask relative overflow-hidden px-gutter pt-16 wide:pt-24">
      <div className="mx-auto grid max-w-[82rem] wide:grid-cols-[minmax(0,0.6fr)_minmax(0,1.4fr)] wide:gap-14 min-[77rem]:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div className="flex flex-col">
          <h2 id="ask-title" className="display text-[clamp(2.1rem,3.9vw,3.6rem)] leading-[1.08]">Ask me <em>anything.</em></h2>
          <p className="mt-4 max-w-[27rem] text-[1.0625rem] leading-relaxed">The questions interviewers usually start with, answered in my own words. Pick one or type yours.</p>
          <div className="ask-face mt-6 wide:mt-auto">
            <Image src="/photo/lalith.webp" alt="" width={694} height={915} sizes="(min-width: 900px) 32rem, 17rem" className="block h-auto w-full" />
          </div>
        </div>

        <div className="relative pb-16 wide:pb-24">
          <div className="ask-bubble p-6 sm:p-9">
            <div aria-live="polite" className="wide:min-h-[19.5rem]">
              <h3 ref={heading} tabIndex={-1} className="scroll-mt-28 rounded font-bold text-[#a8321c]">{question}</h3>
              {answer && answer.q !== question && <p className="mt-1 text-[0.9375rem] text-ink/75">Closest one I’ve answered: {answer.q}</p>}
              <p key={now.turn} className="mt-3 text-[clamp(1.125rem,1.5vw,1.375rem)] leading-relaxed">
                {said.split(" ").map((word, i) => <span key={i} className="ask-word" style={{ "--i": i } as CSSProperties}>{word} </span>)}
              </p>
              <div className="mt-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
                {answer?.proof && (
                  <p className="flex items-baseline gap-3"><span className="display text-[2.25rem] leading-none whitespace-nowrap">{answer.proof.value}</span> <span className="max-w-[15rem] text-[0.9375rem] leading-snug">{answer.proof.label}</span></p>
                )}
                {link && <Link href={link.href} className="link inline-flex min-h-11 items-center gap-2 font-semibold">{link.text} <ArrowRight className="size-4" aria-hidden /></Link>}
              </div>
            </div>
            <form onSubmit={submit} className="mt-6 flex items-center gap-2 rounded-full border-2 border-ink p-1.5 pl-5 focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-[#a8321c]">
              <label htmlFor="question" className="sr-only">Your question</label>
              <input id="question" value={text} onChange={(event) => setText(event.target.value)} autoComplete="off" maxLength={200} enterKeyHint="send"
                placeholder="Type your question" className="min-h-11 min-w-0 flex-1 bg-transparent text-[1.0625rem] outline-none placeholder:text-ink/65" />
              <button type="submit" aria-label="Ask" className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-ink text-white hover:bg-[#a8321c]"><ArrowUp className="size-5" aria-hidden /></button>
            </form>
          </div>
          <ul aria-label="Questions to pick from" className="mt-6 flex flex-wrap gap-2.5 min-[77rem]:min-h-[10rem] min-[77rem]:content-start">
            {chips.map((item) => (
              <li key={item.id} className="wide:max-[77rem]:nth-[n+5]:hidden">
                <button type="button" onClick={() => pick(item)} className="min-h-11 cursor-pointer rounded-full border-2 border-ink/70 px-4 py-1.5 text-left font-medium hover:border-ink hover:bg-ink hover:text-white">{item.q}</button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
