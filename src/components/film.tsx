"use client";

import { useEffect, useRef } from "react";
import { useReducedMotionPreference } from "@/lib/view-store";

// Plays only while it's on screen, and only for people who haven't asked for less motion.
export function Film({ src, label, poster, className }: { src: string; label: string; poster?: string; className?: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const still = useReducedMotionPreference();
  useEffect(() => {
    const element = video.current;
    if (!element || still) return;
    const watcher = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) void element.play().catch(() => {});
      else element.pause();
    }, { threshold: 0.25 });
    watcher.observe(element);
    return () => watcher.disconnect();
  }, [still]);
  return <video ref={video} src={src} poster={poster} muted loop playsInline preload="metadata" controls={still} aria-label={label} className={className} />;
}
