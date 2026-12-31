"use client";

import { useEffect, useRef } from "react";

export type Mood = "napping" | "munching" | "uneasy" | "sweating" | "fainted" | "party";

// Gobble, drawn after the app's own character. His eyes follow the pointer.
export function Monster({ mood, size = 1, className }: { mood: Mood; size?: number; className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const look = (event: PointerEvent) => {
      const box = svg.getBoundingClientRect();
      const dx = event.clientX - box.left - box.width / 2, dy = event.clientY - box.top - box.height * 0.4;
      const far = Math.max(Math.hypot(dx, dy), 60);
      svg.style.setProperty("--ex", `${((dx / far) * 6).toFixed(1)}px`);
      svg.style.setProperty("--ey", `${((dy / far) * 6).toFixed(1)}px`);
    };
    // Only watches the pointer while he's on screen.
    const watcher = new IntersectionObserver(([entry]) => {
      window.removeEventListener("pointermove", look);
      if (entry.isIntersecting) window.addEventListener("pointermove", look, { passive: true });
    });
    watcher.observe(svg);
    return () => {
      watcher.disconnect();
      window.removeEventListener("pointermove", look);
    };
  }, []);
  const asleep = mood === "napping" || mood === "fainted";
  const ink = "#231942";
  return (
    <svg ref={ref} viewBox="0 0 240 220" className={className} data-mood={mood} role="img" aria-label={`Gobble, ${mood}`}>
      <ellipse cx="120" cy="204" rx={70 * size} ry="7" fill={ink} opacity="0.16" />
      <g className="monster" style={{ transformOrigin: "120px 200px" }}>
        <g style={{ transform: `scale(${size}, ${1 + (size - 1) * 0.4})`, transformOrigin: "120px 196px", transition: "transform .5s" }}>
          <path d="M120 60V40" stroke={ink} strokeWidth="5" strokeLinecap="round" />
          <circle cx="120" cy="32" r="10" fill="#f9c74f" stroke={ink} strokeWidth="5" />
          <ellipse cx="88" cy="194" rx="20" ry="10" fill="#6fbf8b" stroke={ink} strokeWidth="5" />
          <ellipse cx="152" cy="194" rx="20" ry="10" fill="#6fbf8b" stroke={ink} strokeWidth="5" />
          <ellipse cx="120" cy="124" rx="78" ry="68" fill={mood === "sweating" ? "#a7bf6f" : "#6fbf8b"} stroke={ink} strokeWidth="5" />
          <ellipse cx="82" cy="84" rx="18" ry="9" fill="#fff" opacity="0.35" transform="rotate(-28 82 84)" />
          <ellipse cx="66" cy="136" rx="11" ry="7" fill="#e58f8f" opacity="0.7" />
          <ellipse cx="174" cy="136" rx="11" ry="7" fill="#e58f8f" opacity="0.7" />
          {[92, 148].map((x) =>
            asleep ? (
              <path key={x} d={mood === "fainted" ? `M${x - 12} 92l24 24m0-24l-24 24` : `M${x - 14} 104q14 12 28 0`} stroke={ink} strokeWidth="6" strokeLinecap="round" fill="none" />
            ) : (
              <g key={x}>
                <circle cx={x} cy="104" r="21" fill="#fff" stroke={ink} strokeWidth="5" />
                <circle cx={x} cy="104" r="9" fill={ink} className="monster-eye" />
              </g>
            ),
          )}
          {mood === "party" ? (
            <path d="M88 144q32 44 64 0z" fill="#5a1f2b" stroke={ink} strokeWidth="5" strokeLinejoin="round" />
          ) : asleep ? (
            <path d="M106 150q14 9 28 0" stroke={ink} strokeWidth="6" strokeLinecap="round" fill="none" />
          ) : (
            <ellipse cx="120" cy="152" rx="26" ry="16" fill="#5a1f2b" stroke={ink} strokeWidth="5" className="monster-mouth" />
          )}
          {mood === "sweating" && <path d="M182 70q12 16 0 24q-12-8 0-24z" fill="#8fd3f4" stroke={ink} strokeWidth="4" />}
        </g>
      </g>
    </svg>
  );
}
