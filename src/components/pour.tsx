"use client";

import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, use, useEffect, useState, type ComponentProps, type MouseEvent, type ReactNode } from "react";
import type { Role } from "@/content/profile";
import { useReducedMotionPreference } from "@/lib/view-store";
import { Fizz } from "./fizz";

interface Spill { href: string; color: string; x: number; y: number }
const PourContext = createContext<(spill: Spill) => void>(() => {});

// Opening a role floods the screen with that can's colour, and the profile appears underneath it.
export function PourProvider({ children }: { children: ReactNode }) {
  const [spill, setSpill] = useState<Spill | null>(null);
  const path = usePathname();
  // Once the page has changed the flood has done its job. Without this, pressing Back brought it down again.
  const [seen, setSeen] = useState(path);
  if (path !== seen) {
    setSeen(path);
    setSpill(null);
  }
  const router = useRouter();

  useEffect(() => {
    if (!spill) return;
    const open = setTimeout(() => router.push(spill.href), 560);
    // Never leave the page covered if navigation stalls.
    const drain = setTimeout(() => setSpill(null), 6000);
    return () => {
      clearTimeout(open);
      clearTimeout(drain);
    };
  }, [spill, router]);

  return (
    <PourContext value={setSpill}>
      {children}
      <AnimatePresence>
        {spill && (
          <motion.div key={spill.href} aria-hidden className="fixed inset-0 z-[60]" style={{ background: spill.color }}
            initial={{ clipPath: `circle(0% at ${spill.x}px ${spill.y}px)` }}
            animate={{ clipPath: `circle(150% at ${spill.x}px ${spill.y}px)` }}
            exit={{ opacity: 0 }} transition={{ duration: 0.7, ease: [0.6, 0, 0.3, 1] }}>
            <Fizz count={130} rush={7} />
          </motion.div>
        )}
      </AnimatePresence>
    </PourContext>
  );
}

export function RoleLink({ role, children, ...rest }: { role: Role; children: ReactNode } & Omit<ComponentProps<typeof Link>, "href" | "role">) {
  const pour = use(PourContext);
  const still = useReducedMotionPreference();
  const href = `/${role.slug}`;
  const open = (event: MouseEvent<HTMLAnchorElement>) => {
    if (still || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const box = event.currentTarget.getBoundingClientRect();
    pour({ href, color: role.color, x: box.left + box.width / 2, y: box.top + box.height / 2 });
  };
  return <Link {...rest} href={href} onClick={open}>{children}</Link>;
}
