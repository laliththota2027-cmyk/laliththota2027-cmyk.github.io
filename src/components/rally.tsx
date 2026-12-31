"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { useReducedMotionPreference } from "@/lib/view-store";

const REACH = 66;

// Badminton, playable: the racket keeps a rally going by itself until someone takes over.
export function Rally() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const still = useReducedMotionPreference();
  const [hits, setHits] = useState(0);
  const [best, setBest] = useState(0);
  const [mine, setMine] = useState(false);
  const game = useRef({ target: 0, mine: false, nudge: 0 });

  useEffect(() => {
    const element = canvas.current;
    const c = element?.getContext("2d");
    if (!element || !c) return;
    const dpr = Math.min(window.devicePixelRatio, 2);
    let width = 0, height = 0, frame = 0, last = 0, count = 0, wait = 0;
    const shuttle = { x: 0, y: 0, vx: 0, vy: 0, turn: 0 };
    const racket = { x: 0, swing: 0 };
    const floor = () => height - 34;
    const level = () => height - 118;

    const serve = () => Object.assign(shuttle, { x: width / 2 + (Math.random() - 0.5) * 80, y: height * 0.2, vx: (Math.random() - 0.5) * 80, vy: 0 });
    const size = () => {
      const first = !width;
      width = element.clientWidth;
      height = element.clientHeight;
      element.width = width * dpr;
      element.height = height * dpr;
      if (first) {
        racket.x = game.current.target = width / 2;
        serve();
      }
      paint();
    };

    const step = (delta: number) => {
      const state = game.current;
      if (!state.mine) state.target = shuttle.x + Math.sin(last / 500) * 12;
      state.target = Math.min(Math.max(state.target + state.nudge * 620 * delta, 40), width - 40);
      racket.x += (state.target - racket.x) * (1 - Math.exp(-(state.mine ? 22 : 9) * delta));
      racket.swing = Math.max(racket.swing - delta * 5, 0);
      if (wait > 0) {
        wait -= delta;
        if (wait <= 0) serve();
        return;
      }
      // Feathers brake it hard, which is why a shuttle drops the way it does.
      const drag = 0.0021 * Math.hypot(shuttle.vx, shuttle.vy);
      shuttle.vx -= shuttle.vx * drag * delta;
      shuttle.vy += (820 - shuttle.vy * drag) * delta;
      const before = shuttle.y;
      shuttle.x += shuttle.vx * delta;
      shuttle.y += shuttle.vy * delta;
      if (shuttle.x < 16 || shuttle.x > width - 16) {
        shuttle.x = Math.min(Math.max(shuttle.x, 16), width - 16);
        shuttle.vx *= -0.7;
      }
      const off = shuttle.x - racket.x;
      if (shuttle.vy > 0 && before <= level() && shuttle.y >= level() && Math.abs(off) < REACH) {
        shuttle.y = level();
        shuttle.vy = -Math.min(Math.sqrt(2 * 820 * height * 0.62) * 1.12, 940);
        shuttle.vx = off * 3.4 + (width / 2 - shuttle.x) * 0.35 + (Math.random() - 0.5) * 150;
        racket.swing = 1;
        setHits(++count);
        if (state.mine) setBest((now) => Math.max(now, count));
      } else if (shuttle.y > floor()) {
        shuttle.y = floor();
        count = 0;
        setHits(0);
        wait = 0.8;
      }
    };

    const paint = () => {
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      c.clearRect(0, 0, width, height);
      // Net and court, drawn flat behind the play.
      const top = height * 0.42, mid = width / 2, base = height - 70;
      c.strokeStyle = "rgb(255 255 255 / 0.5)";
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(-20, height - 14); c.lineTo(width * 0.2, base); c.lineTo(width * 0.8, base); c.lineTo(width + 20, height - 14);
      c.moveTo(mid, base); c.lineTo(mid, height);
      c.stroke();
      const left = width * 0.12, wide = width * 0.76, deep = (base - top) * 0.5;
      c.lineWidth = 1;
      c.strokeStyle = "rgb(255 255 255 / 0.26)";
      c.beginPath();
      for (let x = 0; x <= wide; x += 14) { c.moveTo(left + x, top); c.lineTo(left + x, top + deep); }
      for (let y = 0; y <= deep; y += 14) { c.moveTo(left, top + y); c.lineTo(left + wide, top + y); }
      c.stroke();
      c.fillStyle = "#fff";
      c.fillRect(left, top - 6, wide, 8);
      c.fillRect(left - 5, top - 10, 6, base - top + 10);
      c.fillRect(left + wide - 1, top - 10, 6, base - top + 10);

      // Shadow, racket, shuttle.
      c.fillStyle = "rgb(0 0 0 / 0.25)";
      c.beginPath();
      c.ellipse(shuttle.x, floor() + 14, 8 + (shuttle.y / height) * 12, 4, 0, 0, 7);
      c.fill();

      c.save();
      c.translate(racket.x, level() + 10 - racket.swing * 16);
      c.rotate(-0.12 + racket.swing * 0.3);
      c.strokeStyle = "#dfe6ea";
      c.lineWidth = 5;
      c.beginPath(); c.moveTo(48, 10); c.lineTo(104, 50); c.stroke();
      c.strokeStyle = "#1a1f2e";
      c.lineWidth = 11;
      c.lineCap = "round";
      c.beginPath(); c.moveTo(104, 50); c.lineTo(142, 77); c.stroke();
      c.save();
      c.beginPath(); c.ellipse(0, 0, 58, 21, 0, 0, 7); c.clip();
      c.fillStyle = "rgb(255 255 255 / 0.16)"; c.fillRect(-60, -24, 120, 48);
      c.strokeStyle = "rgb(255 255 255 / 0.8)"; c.lineWidth = 1;
      c.beginPath();
      for (let x = -56; x < 60; x += 9) { c.moveTo(x, -24); c.lineTo(x, 24); }
      for (let y = -18; y < 20; y += 6) { c.moveTo(-60, y); c.lineTo(60, y); }
      c.stroke();
      c.restore();
      c.strokeStyle = "#f9c74f"; c.lineWidth = 6;
      c.beginPath(); c.ellipse(0, 0, 58, 21, 0, 0, 7); c.stroke();
      c.restore();

      c.save();
      c.translate(shuttle.x, shuttle.y - 12);
      c.rotate(shuttle.turn);
      c.fillStyle = "#fff"; c.strokeStyle = "#b9c8c0"; c.lineWidth = 1.2;
      for (let i = -2; i <= 2; i++) {
        c.save(); c.rotate(i * 0.19);
        c.beginPath(); c.moveTo(-3, -4); c.lineTo(-6, -36); c.quadraticCurveTo(0, -42, 6, -36); c.lineTo(3, -4); c.closePath(); c.fill(); c.stroke();
        c.restore();
      }
      c.fillStyle = "#ef5b25"; c.fillRect(-8.5, -7, 17, 4);
      c.fillStyle = "#fff"; c.beginPath(); c.arc(0, -3, 9, 0, Math.PI); c.fill(); c.stroke();
      c.restore();
    };

    const tick = (now: number) => {
      const delta = Math.min((now - last) / 1000, 0.032);
      last = now;
      if (!still || game.current.mine) {
        step(delta);
        // The cork always turns to lead.
        const aim = Math.atan2(-shuttle.vx, shuttle.vy);
        shuttle.turn += Math.atan2(Math.sin(aim - shuttle.turn), Math.cos(aim - shuttle.turn)) * (1 - Math.exp(-9 * delta));
      }
      paint();
      frame = requestAnimationFrame(tick);
    };
    size();
    const resizer = new ResizeObserver(size);
    resizer.observe(element);
    const watcher = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    });
    watcher.observe(element);
    return () => {
      cancelAnimationFrame(frame);
      resizer.disconnect();
      watcher.disconnect();
    };
  }, [still]);

  const take = () => {
    if (game.current.mine) return;
    game.current.mine = true;
    setMine(true);
  };
  const move = (event: PointerEvent<HTMLCanvasElement>) => {
    take();
    game.current.target = event.clientX - event.currentTarget.getBoundingClientRect().left;
  };
  const key = (event: KeyboardEvent, down: boolean) => {
    const way = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!way) return;
    event.preventDefault();
    take();
    game.current.nudge = down ? way : 0;
  };

  return (
    <section aria-label="Badminton" className="bg-[#0c5f42] px-gutter py-20 text-white wide:py-28">
      <div className="mx-auto grid max-w-[78rem] items-center gap-10 wide:grid-cols-[1fr_1.35fr] wide:gap-20">
        <div>
          <h3 className="display heading">I play <em>badminton.</em></h3>
          <p className="mt-4 max-w-[28rem] text-[1.0625rem] leading-relaxed text-white/90">Move across the court to take the racket and keep the shuttle in the air. Arrow keys work too.</p>
          <div className="mt-8 flex items-end gap-8 wide:gap-10">
            <div className="print-photo w-36 shrink-0 -rotate-3 wide:w-44">
              {/* Made with AI, and cropped so there is no face in it. Swap in a real photo when there is one. */}
              <Image src="/photo/badminton.webp" alt="AI-generated picture of a hand holding a badminton racket, with a shuttlecock in the air" width={480} height={740} sizes="11rem" className="block h-auto w-full" />
            </div>
            <div>
              <dl className="grid gap-5">
                <div><dt>Rally</dt><dd className="display text-[2.75rem] leading-none tabular-nums">{hits}</dd></div>
                <div><dt>Your best</dt><dd className="display text-[2.75rem] leading-none tabular-nums">{best}</dd></div>
              </dl>
              <p className="mt-4 text-[0.9375rem] text-white/85">{mine ? "You have the racket." : still ? "Waiting for you to step in." : "Playing by itself until you step in."}</p>
            </div>
          </div>
        </div>
        <canvas ref={canvas} tabIndex={0} role="img" aria-label="A badminton rally you can play with the pointer or arrow keys"
          onPointerMove={move} onPointerDown={move} onKeyDown={(event) => key(event, true)} onKeyUp={(event) => key(event, false)} onBlur={() => { game.current.nudge = 0; }}
          className="h-[27rem] w-full cursor-none touch-pan-y rounded-[1.4rem] bg-[#0f7a55] wide:h-[31rem]" />
      </div>
    </section>
  );
}
