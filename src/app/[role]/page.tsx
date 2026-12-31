import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties, ReactNode } from "react";
import { Bridge, FieldGrid, StallFilm } from "@/components/case-visuals";
import { Contact } from "@/components/contact";
import { Gobble } from "@/components/gobble";
import { Reweigh } from "@/components/reweigh";
import { RoleHero } from "@/components/role-hero";
import { SiteNav } from "@/components/site-nav";
import { person, roleBySlug, roles, type LensId } from "@/content/profile";
import { resumeById } from "@/content/resumes";
import { cases, type Case } from "@/content/work";

// Every page here is known at build time; any other address is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return roles.map(({ slug }) => ({ role: slug }));
}

export async function generateMetadata({ params }: PageProps<"/[role]">): Promise<Metadata> {
  const role = roleBySlug((await params).role);
  return role ? { title: `${person.name}: ${role.label}`, description: `${role.headline} ${person.name}: nearly three years at PepsiCo, now at Masters’ Union.` } : {};
}

const heading = "display heading";
const caseFor = (id: LensId) => cases.find((item) => item.lens === id)!;

function CaseBlock({ item, children, flip = false }: { item: Case; children: ReactNode; flip?: boolean }) {
  return (
    <div className="grid items-center gap-10 wide:grid-cols-[1fr_1.15fr] wide:gap-16">
      <div className={flip ? "wide:order-2" : ""}>
        <p className="font-semibold text-white/85">{item.where}</p>
        <h2 className={`${heading} mt-2`}>{item.title}</h2>
        <p className="mt-4 max-w-[34rem] text-[1.0625rem] leading-relaxed text-white/90">{item.summary}</p>
        <p className="mt-7 flex flex-wrap items-baseline gap-x-3"><strong className="display text-[2.6rem] leading-none">{item.metric.value}</strong><span className="font-semibold">{item.metric.label}</span></p>
        <Link href={`/work/${item.slug}`} className="mt-7 inline-flex min-h-12 items-center gap-2.5 rounded-full bg-white px-6 font-bold text-ink">Read the full story <ArrowRight className="size-4" aria-hidden /></Link>
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

function Stall() {
  const item = caseFor("gm");
  return (
    <div className="grid grid-cols-[1.7fr_1fr] gap-3">
      <Image src={item.image.src} alt={item.image.alt} width={720} height={690} sizes="(min-width: 900px) 32vw, 60vw" className="h-full w-full rounded-2xl object-cover" />
      <StallFilm item={item} className="h-full w-full rounded-2xl object-cover" />
    </div>
  );
}

export default async function RolePage({ params }: PageProps<"/[role]">) {
  const role = roleBySlug((await params).role);
  if (!role) notFound();

  return (
    <>
      <SiteNav resume={`/resume/${resumeById(role.resume).slug}`} />
      <main id="main" tabIndex={-1} style={{ "--tone": role.color, "--shade": role.deep } as CSSProperties}>
        <RoleHero role={role} />

        <section id="inside" aria-label="Skills" className="paper px-gutter py-24 wide:py-32">
          <div className="mx-auto grid max-w-[82rem] gap-12 wide:grid-cols-[1fr_1.9fr] wide:gap-16">
            <div className="wide:sticky wide:top-16 wide:self-start">
              <h2 className={heading}>What I <em style={{ color: role.color }}>bring</em></h2>
              <p className="mt-4 max-w-[24rem] text-[1.0625rem] leading-relaxed">The skills {role.short} teams hire for, with where I have used each one.</p>
            </div>
            <div className="inside border-2 border-ink bg-white p-5 sm:p-8">
              <p className="display border-b-8 border-ink pb-3 text-[clamp(1.4rem,2.1vw,1.9rem)] leading-tight">{role.short}: inside the can</p>
              <ul>
                {role.skills.map((skill) => (
                  <li key={skill.name} className="grid gap-x-6 gap-y-1 border-b border-ink/40 py-4 sm:grid-cols-[1fr_auto]">
                    <h3 className="text-[1.125rem] font-semibold leading-tight">{skill.name}</h3>
                    <p className="display text-[1.3rem] leading-none sm:text-right">{skill.value}</p>
                    <p className="max-w-[38rem] leading-relaxed sm:col-span-2">{skill.proof}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[0.9375rem] leading-relaxed"><strong>Where the numbers come from:</strong> PepsiCo, internship and project figures are from my own record. War of Wits figures are from a case on a fictional company. Revenue means sales, not profit.</p>
            </div>
          </div>
        </section>

        <section aria-label="What you'd ask of me" className="px-gutter py-24 text-white wide:py-32" style={{ background: role.deep }}>
          <div className="mx-auto max-w-[82rem]">
            <h2 className={heading}>What you need, and <em>how I have done it</em></h2>
            <ol className="mt-12">
              {role.asks.map((item) => (
                <li key={item.ask} className="grid items-start gap-x-14 gap-y-5 border-t border-white/40 py-9 wide:grid-cols-[1.25fr_1.2fr_0.8fr]">
                  <h3 className="display text-[clamp(1.3rem,1.8vw,1.75rem)] leading-[1.2]">{item.ask}</h3>
                  <p className="max-w-[34rem] text-[1.0625rem] leading-relaxed text-white/90">{item.answer}</p>
                  <p className="wide:text-right"><strong className="display block whitespace-nowrap text-[clamp(2rem,3vw,2.75rem)] leading-none">{item.value}</strong><span className="mt-2 block">{item.label}</span></p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-label="Proof" className="cola px-gutter py-24 text-white wide:py-32">
          <div className="mx-auto max-w-[82rem] space-y-28">
            {role.id === "founder" && <CaseBlock item={caseFor("founder")}><FieldGrid /></CaseBlock>}
            {role.id === "gm" && (
              <>
                <CaseBlock item={caseFor("gm")}><Stall /></CaseBlock>
                <CaseBlock item={caseFor("founder")} flip><FieldGrid /></CaseBlock>
              </>
            )}
            {role.id === "hrbp" && (
              <>
                <CaseBlock item={caseFor("founder")}><FieldGrid /></CaseBlock>
                <CaseBlock item={caseFor("hrbp")} flip><Bridge /></CaseBlock>
              </>
            )}
          </div>
        </section>

        {role.id === "founder" && <Gobble />}
        {role.id === "hrbp" && <Reweigh />}

        <section aria-label="First 90 days" className="paper px-gutter py-24 wide:py-32">
          <div className="mx-auto max-w-[82rem]">
            <h2 className={heading}>If you hire me: <em style={{ color: role.color }}>your return in 90 days</em></h2>
            <p className="mt-4 max-w-[38rem] text-[1.0625rem] leading-relaxed">What I would put on the table, and when you would have it.</p>
            <ol className="mt-10 grid gap-5 wide:grid-cols-3">
              {role.plan.map((step, i) => (
                <li key={step.when} className="flex flex-col rounded-[1.4rem] p-7 text-white wide:min-h-[21rem]" style={{ background: `color-mix(in oklab, ${role.color} ${100 - i * 34}%, ${role.deep})` }}>
                  <p className="font-semibold">{step.when}</p>
                  <h3 className="display mt-2 text-[1.75rem] leading-[1.1]">{step.title}</h3>
                  <p className="mt-4 leading-relaxed">{step.text}</p>
                  <p className="mt-6 border-t border-white/50 pt-4 leading-snug wide:mt-auto"><span className="block text-[0.9375rem]">You get</span><strong className="font-semibold">{step.gives}</strong></p>
                </li>
              ))}
            </ol>

            <h2 className={`${heading} mt-24`}>How I got here</h2>
            <ol className="mt-12">
              {role.path.map((stop) => (
                <li key={stop.title} className="grid gap-x-12 gap-y-3 border-t border-ink py-7 wide:grid-cols-[13rem_1fr_1.3fr]">
                  <p className="display text-[1.25rem] leading-tight">{stop.when}</p>
                  <h3 className="text-[1.125rem] font-semibold leading-snug">{stop.title}</h3>
                  <ul className="space-y-2.5 leading-relaxed">{stop.points.map((point) => <li key={point}>{point}</li>)}</ul>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <Contact initial={role.id} />
      </main>
    </>
  );
}
