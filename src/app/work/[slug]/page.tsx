import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { Bridge, FieldGrid, StallFilm } from "@/components/case-visuals";
import { person, roleById } from "@/content/profile";
import { SiteNav } from "@/components/site-nav";
import { cases } from "@/content/work";

// Every page here is known at build time; any other address is a 404.
export const dynamicParams = false;

const find = (slug: string) => cases.find((item) => item.slug === slug);

export function generateStaticParams() {
  return cases.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const item = find((await params).slug);
  return item ? { title: `${item.title}: ${person.name}`, description: item.summary } : {};
}

const heading = "display text-[clamp(1.5rem,2.4vw,2.2rem)] leading-[1.18]";

export default async function CasePage({ params }: PageProps<"/work/[slug]">) {
  const item = find((await params).slug);
  if (!item) notFound();
  const next = cases[(cases.indexOf(item) + 1) % cases.length];
  const role = roleById(item.lens);

  return (
    <>
      <SiteNav />
      <main id="main" tabIndex={-1} style={{ "--lens": role.color } as CSSProperties}>
        <header className="relative overflow-hidden px-gutter pb-16 pt-16" style={{ background: "var(--lens)" }}>
          <div className="mx-auto max-w-[82rem]">
            <p className="mt-16 font-medium wide:mt-24">{item.where}</p>
            <h1 className="mt-3 display max-w-[18ch] text-[clamp(2.3rem,5.4vw,5rem)] leading-[1.04]">{item.title}</h1>
            <p className="mt-6 max-w-[34ch] text-[clamp(1.15rem,1.6vw,1.45rem)] font-medium leading-snug">{item.subject}</p>
            <dl className="mt-12 grid gap-x-10 gap-y-5 sm:grid-cols-3">
              {item.meta.map(([term, text]) => (
                <div key={term} className="border-t border-white/50 pt-3">
                  <dt className="font-bold">{term}</dt>
                  <dd className="mt-1 leading-snug">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </header>

        <div className="px-gutter">
          <div className="mx-auto max-w-[82rem]">
            <section className="grid gap-8 py-20 wide:grid-cols-[1fr_1.3fr] wide:gap-16">
              <h2 className={heading}>{item.question}</h2>
              <p className="max-w-[40rem] text-[1.125rem] leading-relaxed text-white/85">{item.situation}</p>
            </section>

            {item.lens === "gm" ? (
              <div className="grid gap-4 sm:grid-cols-[1.9fr_1fr]">
                <Image src={item.image.src} alt={item.image.alt} width={item.image.width} height={item.image.height} priority
                  sizes="(min-width: 900px) 58vw, 92vw" className="h-full w-full rounded-2xl object-cover" />
                <StallFilm item={item} className="h-full max-h-[44rem] w-full rounded-2xl object-cover" />
              </div>
            ) : (
              <div className="mx-auto max-w-[56rem]">{item.lens === "founder" ? <FieldGrid /> : <Bridge />}</div>
            )}
            {item.lens === "gm" && <p className="mt-3 text-[0.9375rem] text-white/75">{item.image.caption}</p>}

            <section className="grid gap-8 py-20 wide:grid-cols-[1fr_1.3fr] wide:gap-16">
              <h2 className={heading}>What we did, in order</h2>
              <ol className="max-w-[44rem]">
                {item.steps.map((step, i) => (
                  <li key={step} className="grid grid-cols-[2.5rem_1fr] border-t border-white/25 py-5 text-[1.0625rem] leading-relaxed">
                    <span className="font-bold tabular-nums">{i + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </div>

        <section className="px-gutter py-16" style={{ background: "var(--lens)" }} aria-label="Results">
          <dl className="mx-auto grid max-w-[82rem] gap-10 sm:grid-cols-3">
            {item.results.map((result) => (
              <div key={result.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-3 max-w-[26ch] text-[1.0625rem] font-medium leading-snug">{result.label}</dt>
                <dd className="display whitespace-nowrap text-[clamp(2.2rem,3.6vw,3.3rem)] leading-none">{result.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="px-gutter">
          <div className="mx-auto max-w-[82rem]">
            <section className="grid gap-8 py-20 wide:grid-cols-[1fr_1.3fr] wide:gap-16">
              <h2 className={heading}>{item.choicesTitle}</h2>
              <dl className="max-w-[44rem]">
                {item.choices.map((choice) => (
                  <div key={choice.title} className="border-t border-white/25 py-5">
                    <dt className="text-[1.25rem] font-bold tracking-[-0.02em]">{choice.title}</dt>
                    <dd className="mt-1.5 text-[1.0625rem] leading-relaxed text-white/85">{choice.why}</dd>
                  </div>
                ))}
              </dl>
            </section>

            {item.lens === "founder" && (
              <figure>
                <Image src={item.image.src} alt={item.image.alt} width={item.image.width} height={item.image.height}
                  sizes="92vw" className="w-full rounded-2xl" />
                <figcaption className="mt-3 text-[0.9375rem] text-white/75">{item.image.caption}</figcaption>
              </figure>
            )}

            <section className="grid gap-12 py-20 wide:grid-cols-2 wide:gap-16">
              <div>
                <h2 className={heading}>What I learned</h2>
                <p className="mt-4 max-w-[36rem] text-[1.125rem] leading-relaxed text-white/85">{item.lesson}</p>
              </div>
              <div>
                <h2 className={heading}>What I&apos;d do next</h2>
                <p className="mt-4 max-w-[36rem] text-[1.125rem] leading-relaxed text-white/85">{item.next}</p>
              </div>
            </section>

            <figure className="border-t border-white/25 py-16">
              <blockquote className="italic-serif max-w-[34ch] text-[clamp(1.4rem,2.5vw,2.3rem)] leading-[1.25]">“{item.quote.text}”</blockquote>
              <figcaption className="mt-5 text-white/80">{item.quote.by}, {item.quote.from}</figcaption>
            </figure>
            {item.note && <p className="pb-12 text-[0.9375rem] text-white/75">{item.note}</p>}

            <nav aria-label="Next" className="flex flex-wrap items-center justify-between gap-6 border-t border-white/25 py-12">
              <Link href={`/work/${next.slug}`} className="inline-flex min-h-11 items-center gap-3 text-[1.125rem] font-semibold">
                Next: {next.title} <ArrowRight className="size-5" aria-hidden />
              </Link>
              <Link href={`/${role.slug}`} className="link inline-flex min-h-11 items-center font-semibold">My {role.short} profile</Link>
              <a href={`mailto:${person.email}?subject=${encodeURIComponent(item.title)}`} className="link inline-flex min-h-11 items-center font-semibold">Ask me about this</a>
            </nav>
          </div>
        </div>
      </main>
    </>
  );
}
