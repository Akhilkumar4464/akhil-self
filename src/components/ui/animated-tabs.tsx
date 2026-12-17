"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  href: string;
}

interface AnimatedNavLinksProps {
  items: readonly NavItem[];
  className?: string;
}

/**
 * Motion Primitives-style sliding pill highlight for navigation links.
 */
export function AnimatedNavLinks({ items, className }: AnimatedNavLinksProps) {
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const prefersReduced = useReducedMotion();

  return (
    <nav
      aria-label="Primary navigation"
      onMouseLeave={() => setHoveredHref(null)}
      className={cn("flex items-center gap-1", className)}
    >
      {items.map((item) => {
        const isHovered = hoveredHref === item.href;
        return (
          <a
            key={item.href}
            href={item.href}
            onMouseEnter={() => setHoveredHref(item.href)}
            onFocus={() => setHoveredHref(item.href)}
            onBlur={() => setHoveredHref(null)}
            className="relative rounded-lg px-3 py-2 text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
          >
            {isHovered && (
              <motion.span
                layoutId="navbar-hover-pill"
                transition={
                  prefersReduced
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 380, damping: 30 }
                }
                aria-hidden="true"
                className="absolute inset-0 -z-10 rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)]"
              />
            )}
            <span className="relative z-10">{item.label}</span>
          </a>
        );
      })}
    </nav>
  );
}
