import { Fragment } from "react";
import type { Block, Resume } from "@/content/resumes";

// **bold** and _italic_, nested one level.
function Rich({ text }: { text: string }) {
  return text.split(/(\*\*.+?\*\*|^_[^]+_$|_[^_]+_)/).map((part, i) => {
    if (part.startsWith("**")) return <b key={i}>{part.slice(2, -2)}</b>;
    if (part.length > 1 && part.startsWith("_") && part.endsWith("_")) return <i key={i}><Rich text={part.slice(1, -1)} /></i>;
    return <Fragment key={i}>{part}</Fragment>;
  });
}

function Line({ block }: { block: Block }) {
  if ("gap" in block) return <div className="cv-gap" />;
  if ("sub" in block) return <p className="cv-sub">{block.sub}</p>;
  if ("bullet" in block) return <p className="cv-bullet">●<Rich text={block.bullet} /></p>;
  if ("text" in block) return <p><Rich text={block.text} /></p>;
  return (
    <div className="cv-row">
      <div>{block.head.map((text) => <p key={text}><Rich text={text} /></p>)}</div>
      <div className="cv-when"><p>{block.when}</p><p><b>{block.where}</b></p></div>
    </div>
  );
}

/** Lalith's résumé in its own layout: one A4 page, printed from here to make the PDF. As a preview it's a picture, so it has no headings. */
export function ResumeSheet({ resume, preview = false }: { resume: Resume; preview?: boolean }) {
  const Name = preview ? "p" : "h1";
  const Label = preview ? "p" : "h2";
  return (
    <article className="cv">
      <header className="cv-head">
        <Name className="cv-name">LALITH THOTA</Name>
        <p><a href="mailto:lalith.thota2027@mastersunion.org">lalith.thota2027@mastersunion.org</a> | +91 7981143953 | <a href="https://www.linkedin.com/in/lalith-thota-a8b609216/">LinkedIn</a></p>
      </header>
      {resume.sections.map((section) => (
        <section key={section.label[0]} className="cv-section">
          <Label className="cv-label">{section.label.map((word) => <span key={word}>{word}</span>)}</Label>
          <div>{section.blocks.map((block, i) => <Line key={i} block={block} />)}</div>
        </section>
      ))}
    </article>
  );
}
