"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  href: string;
}

interface AnimatedNavLinksProps {
  items: readonly NavItem[];
  activeHref?: string | null;
  className?: string;
}

/**
 * Motion Primitives-style sliding pill highlight synced with scroll & hover.
 */
export function AnimatedNavLinks({
  items,
  activeHref = null,
  className,
}: AnimatedNavLinksProps) {
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const currentTarget = hoveredHref ?? activeHref;

  return (
    <nav
      aria-label="Primary navigation"
      onMouseLeave={() => setHoveredHref(null)}
      className={cn("flex items-center gap-1", className)}
    >
      {items.map((item) => {
        const isHighlighted = currentTarget === item.href;
        const isActive = activeHref === item.href;

        return (
          <a
            key={item.href}
            href={item.href}
            onMouseEnter={() => setHoveredHref(item.href)}
            onFocus={() => setHoveredHref(item.href)}
            onBlur={() => setHoveredHref(null)}
            className={cn(
              "relative rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              isActive
                ? "text-[var(--fg)]"
                : "text-[var(--muted)] hover:text-[var(--fg)]"
            )}
          >
            {isHighlighted && (
              <motion.span
                layoutId="navbar-active-pill"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                aria-hidden="true"
                className={cn(
                  "absolute inset-0 -z-10 rounded-lg border",
                  isActive && !hoveredHref
                    ? "border-[var(--accent)]/35 bg-[var(--accent-soft)]"
                    : "border-[var(--border)] bg-[var(--surface-elevated)]"
                )}
              />
            )}
            <span className="relative z-10">{item.label}</span>
          </a>
        );
      })}
    </nav>
  );
}
