import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Fizz } from "@/components/fizz";
import { SiteNav } from "@/components/site-nav";
import { person, roles } from "@/content/profile";

export const metadata: Metadata = { title: `Page not found: ${person.name}`, alternates: { canonical: null } };

export default function NotFound() {
  return (
    <>
      <SiteNav />
      <main id="main" tabIndex={-1} className="pool relative grid min-h-svh content-center overflow-hidden px-gutter py-28 text-white" style={{ "--tone": roles[0].color, "--shade": roles[0].deep } as CSSProperties}>
        <Fizz count={60} />
        <div className="relative mx-auto w-full max-w-[82rem]">
          <h1 className="display text-[clamp(2.4rem,6vw,5rem)] leading-[1.04]">This one’s <em>empty.</em></h1>
          <p className="mt-5 max-w-[32rem] text-[1.125rem] leading-relaxed">There’s no page at this address. It may have moved, or the link may have a typo.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/" className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-white px-6 font-bold text-ink">Go to the main page <ArrowRight className="size-4" aria-hidden /></Link>
            <Link href="/resume" className="inline-flex min-h-12 items-center rounded-full border-2 border-white/70 px-6 font-bold hover:bg-white/15">See my résumés</Link>
          </div>
        </div>
      </main>
    </>
  );
}
