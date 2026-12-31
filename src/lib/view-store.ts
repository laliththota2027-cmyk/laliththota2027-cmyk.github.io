import { useSyncExternalStore } from "react";
import type { LensId } from "@/content/profile";

// The role being looked at lives outside React so the WebGL loop can read it without re-rendering.
let role: LensId | null = null;
let origin: { x: number; y: number } | null = null;
const listeners = new Set<() => void>();

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export const getRole = () => role;

export function showRole(next: LensId | null, from?: { x: number; y: number }) {
  if (role === next) return;
  role = next;
  if (from) origin = from;
  listeners.forEach((listener) => listener());
}

// Where the last change was triggered, so the wall can ripple out from that can.
export function takeWaveOrigin() {
  const from = origin ?? { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  origin = null;
  return from;
}

export const useRole = () => useSyncExternalStore(subscribe, getRole, () => null);

const motionQuery = "(prefers-reduced-motion: reduce)";
export const useReducedMotionPreference = () =>
  useSyncExternalStore(
    (listener) => {
      const query = window.matchMedia(motionQuery);
      query.addEventListener("change", listener);
      return () => query.removeEventListener("change", listener);
    },
    () => window.matchMedia(motionQuery).matches,
    () => false,
  );
