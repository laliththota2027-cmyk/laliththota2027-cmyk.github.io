"use client";

import { Mail, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { person } from "@/content/profile";
import { OutsideLink } from "./outside-link";

const link = "flex min-h-11 items-center rounded-full px-3 text-[0.9375rem] font-medium hover:bg-white/15";
const sections = [
  ["#work", "Work"], ["#ai-projects", "AI projects"], ["#record", "Experience"],
  ["#beyond", "Beyond work"], ["#ask", "Ask me"], ["#contact", "Contact"],
] as const;

/** Clear over the top of the page, gone while reading down, back as soon as you scroll up. */
function useHeaderState() {
  const [state, setState] = useState<"top" | "shown" | "hidden">("top");
  const jumping = useRef(false);

  useEffect(() => {
    let last = window.scrollY, frame = 0, landed: ReturnType<typeof setTimeout>;
    const read = () => {
      frame = 0;
      const now = window.scrollY;
      if (now < 80) setState("top");
      else if (jumping.current) setState("hidden");
      else if (Math.abs(now - last) > 6) setState(now < last ? "shown" : "hidden");
      else return;
      last = now;
    };
    const scroll = () => {
      frame ||= requestAnimationFrame(read);
      // A jump is over once the page has been still for a moment.
      clearTimeout(landed);
      landed = setTimeout(() => (jumping.current = false), 160);
    };
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", scroll);
      cancelAnimationFrame(frame);
      clearTimeout(landed);
    };
  }, []);

  // Following a link to a section puts the keyboard there too, and keeps the bar off its heading.
  const jump = (event: MouseEvent) => {
    const to = (event.target as HTMLElement).closest("a")?.hash;
    const section = to && document.querySelector<HTMLElement>(to);
    if (!section) return;
    jumping.current = true;
    setTimeout(() => {
      section.tabIndex = -1;
      section.focus({ preventScroll: true });
    });
  };
  return { state, jump };
}

export function SiteNav({ home = false, resume = "/resume" }: { home?: boolean; resume?: string }) {
  const { state, jump } = useHeaderState();
  const menu = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const at = (hash: string) => (home ? hash : `/${hash}`);
  const close = () => menu.current?.close();

  // The menu is for narrow screens: turning a tablet sideways shouldn't leave it stuck open.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 56.25rem)");
    const shut = () => wide.matches && menu.current?.close();
    wide.addEventListener("change", shut);
    return () => wide.removeEventListener("change", shut);
  }, []);

  return (
    <header className="site-nav" data-state={state} onClick={jump}>
      <nav aria-label="Main" className="-ml-3 flex">
        <button type="button" aria-haspopup="dialog" aria-expanded={open} onClick={() => { menu.current?.showModal(); setOpen(true); }}
          className={`${link} cursor-pointer gap-2 wide:hidden`}>
          <Menu className="size-5" aria-hidden /> Menu
        </button>
        {!home && <Link className={`${link} display !text-[1.25rem] leading-none max-wide:hidden`} href="/" aria-label="Lalith Thota, home">Lalith Thota</Link>}
        {sections.map(([hash, name]) => <Link key={hash} className={`${link} max-wide:hidden`} href={at(hash)}>{name}</Link>)}
        <Link className={link} href={resume}>Résumé</Link>
      </nav>
      <a href={`mailto:${person.email}`} className="flex min-h-11 items-center gap-2 rounded-full bg-white px-4 text-[0.9375rem] font-semibold text-ink">
        <Mail className="size-4" aria-hidden /> Email me
      </a>

      {/* A real modal: the browser keeps focus inside, closes it on Escape and hands focus back. */}
      <dialog ref={menu} aria-label="Menu" className="menu" onClose={() => setOpen(false)}>
        <div className="flex items-center justify-between">
          <Link href="/" onClick={close} className="display flex min-h-11 items-center text-[1.375rem]">Lalith Thota</Link>
          <button type="button" onClick={close} className="-mr-2 flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-3 font-medium hover:bg-white/15"><X className="size-5" aria-hidden /> Close</button>
        </div>
        <nav aria-label="Sections" className="my-auto py-6">
          <ul>
            {[...sections.map(([hash, name]) => [at(hash), name]), [resume, "Résumé"]].map(([href, name]) => (
              <li key={href} className="border-b border-white/25 first:border-t"><Link href={href} onClick={close} className="display flex min-h-13 items-center text-[1.5rem]">{name}</Link></li>
            ))}
          </ul>
        </nav>
        <p className="flex flex-wrap gap-x-6">
          <a className="link inline-flex min-h-11 items-center" href={person.phoneLink}>{person.phone}</a>
          <OutsideLink className="link inline-flex min-h-11 items-center" href={person.linkedin}>LinkedIn</OutsideLink>
        </p>
      </dialog>
    </header>
  );
}
