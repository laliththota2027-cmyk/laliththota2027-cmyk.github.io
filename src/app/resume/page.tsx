import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ResumeSheet } from "@/components/resume-sheet";
import { SiteNav } from "@/components/site-nav";
import { person, roleById } from "@/content/profile";
import { resumes } from "@/content/resumes";

export const metadata: Metadata = { title: `Résumé: ${person.name}`, description: "Two versions of Lalith Thota’s résumé: one for Founder’s Office and General Management, one for People & Culture. Read online or download the PDF." };

export default function ChooseResume() {
  return (
    <>
      <SiteNav />
      <main id="main" tabIndex={-1} className="choose">
        <h1 className="sr-only">Choose a résumé</h1>
        {resumes.map((resume) => {
          const role = roleById(resume.id === "people" ? "hrbp" : "founder");
          return (
            <div key={resume.id} className="choice" style={{ "--tone": role.color, "--shade": role.deep } as CSSProperties}>
              <div className="choice-words">
                <h2><span className="block text-[1.0625rem]">Résumé for</span>{" "}
                <span className="display mt-2 block max-w-[19ch] text-[clamp(1.7rem,2.9vw,2.8rem)] leading-[1.1]">{resume.title}</span></h2>
                <span className="mt-3 block text-white/85">{resume.covers}</span>
                <Link href={`/resume/${resume.slug}`} aria-label={`Open the résumé for ${resume.title}`} className="choice-open">Open résumé <ArrowUpRight className="size-4" aria-hidden /></Link>
              </div>
              <div className="choice-sheet" aria-hidden inert><ResumeSheet resume={resume} preview /></div>
            </div>
          );
        })}
      </main>
    </>
  );
}
