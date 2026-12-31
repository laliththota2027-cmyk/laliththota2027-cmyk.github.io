import { ArrowLeft, Download } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ResumeSheet } from "@/components/resume-sheet";
import { person } from "@/content/profile";
import { resumes } from "@/content/resumes";

// Every page here is known at build time; any other address is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return resumes.map(({ slug }) => ({ kind: slug }));
}

const find = (slug: string) => resumes.find((item) => item.slug === slug);

export async function generateMetadata({ params }: PageProps<"/resume/[kind]">): Promise<Metadata> {
  const resume = find((await params).kind);
  return resume ? { title: `${person.name}: résumé, ${resume.title}`, description: `${person.name}’s one-page résumé for ${resume.title} roles. Read it here or download the PDF.` } : {};
}

export default async function ResumePage({ params }: PageProps<"/resume/[kind]">) {
  const resume = find((await params).kind);
  if (!resume) notFound();
  return (
    <main id="main" tabIndex={-1} className="cv-page">
      <div className="cv-bar">
        <Link href="/resume" className="inline-flex min-h-11 items-center gap-2 font-medium"><ArrowLeft className="size-4" aria-hidden /> Both résumés</Link>
        <a href={resume.file} download className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 font-medium text-white"><Download className="size-4" aria-hidden /> Download PDF</a>
      </div>
      <ResumeSheet resume={resume} />
    </main>
  );
}
