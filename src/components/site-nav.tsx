import { Mail } from "lucide-react";
import Link from "next/link";
import { person } from "@/content/profile";

const link = "flex min-h-11 items-center rounded-full px-3 text-[0.9375rem] font-medium hover:bg-white/15";

export function SiteNav({ home = false, resume = "/resume" }: { home?: boolean; resume?: string }) {
  const at = (hash: string) => (home ? hash : `/${hash}`);
  return (
    <header className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-gutter py-4 text-white">
      <nav aria-label="Main" className="-ml-3 flex">
        {!home && <Link className={`${link} display !text-[1.25rem] leading-none max-sm:hidden`} href="/" aria-label="Lalith Thota, home">Lalith Thota</Link>}
        <Link className={link} href={at("#work")}>Work</Link>
        <Link className={link} href={at("#ai-projects")}>AI projects</Link>
        <Link className={`${link} max-wide:hidden`} href={at("#record")}>Experience</Link>
        <Link className={`${link} max-wide:hidden`} href={at("#beyond")}>Beyond work</Link>
        <Link className={`${link} max-wide:hidden`} href={at("#ask")}>Ask me</Link>
        <Link className={link} href={resume}>Résumé</Link>
      </nav>
      <a href={`mailto:${person.email}`} className="flex min-h-11 items-center gap-2 rounded-full bg-white px-4 text-[0.9375rem] font-semibold text-ink">
        <Mail className="size-4" aria-hidden />
        <span className="max-sm:sr-only">Email me</span>
      </a>
    </header>
  );
}
