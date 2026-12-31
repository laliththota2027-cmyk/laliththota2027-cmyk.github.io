import Link from "next/link";
import { awards, record } from "@/content/record";

const tones = ["#1d35e0", "#cf3118", "#007a4d", "#0a1257", "#8a1f0e", "#00573a"];

// Wins, as bottle caps from the same wall.
function Cap({ value, text, detail, tone, turn }: { value: string; text: string; detail: string; tone: string; turn: number }) {
  return (
    <li className="flex flex-col items-center text-center">
      <div className="cap" style={{ background: tone, rotate: `${turn}deg` }}>
        <div className="cap-face">
          <span className="display block text-[clamp(1.2rem,1.7vw,1.6rem)] leading-none">{value}</span>
          <span className="mt-1.5 block text-[0.8125rem] font-medium leading-tight">{text}</span>
        </div>
      </div>
      <p className="mt-4 max-w-[13rem] text-[0.9375rem] leading-snug">{detail}</p>
    </li>
  );
}

export function Record() {
  return (
    <section id="record" aria-label="Experience and education" className="paper relative px-gutter py-20 wide:py-28">
      <div className="mx-auto max-w-[82rem]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="display heading">Experience, education <em className="text-[#cf3118]">and recognition</em></h2>
          <Link href="/resume" className="inline-flex min-h-11 items-center rounded-full bg-ink px-6 font-semibold text-white">See my résumés</Link>
        </div>

        <ul className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 wide:grid-cols-6">
          {awards.map((award, i) => <Cap key={award.detail + award.value} {...award} tone={tones[i]} turn={[-9, 6, -4, 8, -7, 5][i]} />)}
        </ul>

        <ol className="mt-20">
          {record.map((entry) => (
            <li key={entry.place} className="grid gap-x-8 gap-y-4 border-t border-ink py-8 wide:grid-cols-[13rem_1fr] xl:grid-cols-[17rem_1fr]">
              <div>
                <p className="display text-[1.1875rem] leading-tight">{entry.when}</p>
                <p className="mt-2 max-w-[24ch] leading-snug">{entry.place}</p>
                {entry.note && <p className="italic-serif mt-2 text-[1.0625rem] text-[#a62512]">{entry.note}</p>}
              </div>
              <div className="space-y-7">
                {entry.stages.map((stage) => (
                  <div key={stage.title}>
                    <h3 className="flex flex-wrap items-baseline justify-between gap-x-6 text-[1.125rem] font-semibold leading-snug">
                      {stage.title}{stage.when && <span className="text-[0.9375rem] font-normal">{stage.when}</span>}
                    </h3>
                    <ul className="points mt-2.5">{stage.points.map((point) => <li key={point}>{point}</li>)}</ul>
                  </div>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
