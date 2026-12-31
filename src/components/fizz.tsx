"use client";

import { useEffect, useRef } from "react";
import { useReducedMotionPreference } from "@/lib/view-store";

// Rising bubbles that swerve around the pointer. Drawn only while the section is on screen.
export function Fizz({ count = 60, rush = 1, className = "" }: { count?: number; rush?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const still = useReducedMotionPreference();

  useEffect(() => {
    const canvas = ref.current;
    const c = canvas?.getContext("2d");
    if (!canvas || !c || still) return;
    const dpr = Math.min(window.devicePixelRatio, 1.5);
    let width = 0, height = 0, frame = 0, last = 0;
    const pointer = { x: -999, y: -999 };
    const fresh = (anywhere: boolean) => {
      const r = 1.5 + Math.random() ** 3 * 15;
      return { x: Math.random() * width, y: anywhere ? Math.random() * height : height + r + Math.random() * 60, r, push: 0, phase: Math.random() * 7 };
    };
    let bubbles: ReturnType<typeof fresh>[] = [];
    const size = () => {
      const first = !width;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      const total = Math.round(count * Math.min(1, 0.45 + width / 2200));
      if (first || bubbles.length !== total) bubbles = Array.from({ length: total }, () => fresh(rush === 1));
    };
    const draw = (now: number) => {
      const delta = Math.min((now - last) / 1000, 0.05);
      last = now;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      c.clearRect(0, 0, width, height);
      for (const b of bubbles) {
        b.y -= (18 + b.r * 7) * rush * delta;
        const dx = b.x - pointer.x, dy = b.y - pointer.y;
        const gap = Math.hypot(dx, dy);
        if (gap < 130) b.push += (dx / (gap || 1)) * (130 - gap) * 5 * delta;
        b.push *= 1 - 2.2 * delta;
        b.x += (b.push + Math.sin(now / 700 + b.phase) * (6 + b.r * 0.6)) * delta;
        if (b.y < -b.r * 2) Object.assign(b, fresh(false));
        c.beginPath();
        c.arc(b.x, b.y, b.r, 0, 6.3);
        c.fillStyle = "rgb(255 255 255 / 0.10)";
        c.fill();
        c.lineWidth = Math.max(0.8, b.r * 0.09);
        c.strokeStyle = "rgb(255 255 255 / 0.5)";
        c.stroke();
        if (b.r > 4) {
          c.beginPath();
          c.arc(b.x - b.r * 0.35, b.y - b.r * 0.38, b.r * 0.2, 0, 6.3);
          c.fillStyle = "rgb(255 255 255 / 0.85)";
          c.fill();
        }
      }
      frame = requestAnimationFrame(draw);
    };
    const move = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = event.clientX - box.left;
      pointer.y = event.clientY - box.top;
    };
    size();
    const resizer = new ResizeObserver(size);
    resizer.observe(canvas);
    const watcher = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      if (!entry.isIntersecting) return;
      window.addEventListener("pointermove", move, { passive: true });
      last = performance.now();
      frame = requestAnimationFrame(draw);
    });
    watcher.observe(canvas);
    return () => {
      cancelAnimationFrame(frame);
      resizer.disconnect();
      watcher.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, [count, rush, still]);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 size-full ${className}`} />;
}
