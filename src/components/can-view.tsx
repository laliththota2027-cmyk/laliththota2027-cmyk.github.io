"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import type { Group } from "three";
import { roleById, type LensId } from "@/content/profile";
import { createCan, createDrops, loadCanFonts } from "@/lib/can";
import { StudioLight } from "./studio-light";

function Can({ id, still }: { id: LensId; still: boolean }) {
  const holder = useRef<Group>(null);
  const canvas = useThree((state) => state.gl.domElement);
  const invalidate = useThree((state) => state.invalidate);
  const motion = useRef({ spin: still ? 0 : -9, speed: 0, tilt: 0.12, held: false, x: 0, y: 0, clock: 0, seen: true });

  useEffect(() => {
    const state = motion.current;
    const group = holder.current;
    if (!group) return;
    let gone = false;
    let made: ReturnType<typeof createCan> | null = null;
    const wet = createDrops();
    void loadCanFonts().then(() => {
      if (gone) return;
      made = createCan(roleById(id), wet);
      group.add(made.can);
      invalidate();
    });
    const down = (event: PointerEvent) => {
      Object.assign(state, { held: true, x: event.clientX, y: event.clientY, speed: 0 });
      canvas.setPointerCapture(event.pointerId);
      invalidate();
    };
    const move = (event: PointerEvent) => {
      if (!state.held) return;
      const dx = event.clientX - state.x;
      state.spin += dx * 0.011;
      state.speed = dx * 0.5;
      state.tilt = Math.min(Math.max(state.tilt + (event.clientY - state.y) * 0.004, -0.35), 0.6);
      state.x = event.clientX;
      state.y = event.clientY;
      invalidate();
    };
    const up = () => {
      state.held = false;
      invalidate();
    };
    const watcher = new IntersectionObserver(([entry]) => {
      state.seen = entry.isIntersecting;
      invalidate();
    });
    watcher.observe(canvas);
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);
    return () => {
      gone = true;
      wet.dispose();
      if (made) {
        group.remove(made.can);
        made.dispose();
      }
      watcher.disconnect();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
    };
  }, [canvas, id, invalidate]);

  useFrame((_, rawDelta) => {
    const state = motion.current;
    const group = holder.current;
    if (!group) return;
    const delta = Math.min(rawDelta, 0.05);
    state.clock += delta;
    if (!state.held) {
      // Settles on whichever side is nearest: the label, or the list of what's inside.
      const rest = Math.round(state.spin / Math.PI) * Math.PI;
      if (still) state.spin = rest;
      else {
        state.speed += ((rest - state.spin) * 9 - state.speed * 3) * delta;
        state.spin += state.speed * delta;
      }
      state.tilt += (0.12 - state.tilt) * (1 - Math.exp(-3 * delta));
    }
    const bob = still ? 0 : Math.sin(state.clock * 1.1);
    group.rotation.set(state.tilt, state.spin + bob * 0.07, -0.07);
    group.position.y = bob * 0.008;
    if (state.seen && !still) invalidate();
  });

  return <group ref={holder} />;
}

export default function CanView({ id, still }: { id: LensId; still: boolean }) {
  return (
    <Canvas flat frameloop="demand" dpr={[1, 2]} camera={{ position: [0, 0, 3.3], fov: 20 }}
      gl={{ antialias: true, alpha: true }} style={{ touchAction: "pan-y", cursor: "grab" }} aria-hidden>
      <StudioLight />
      <Can id={id} still={still} />
    </Canvas>
  );
}
