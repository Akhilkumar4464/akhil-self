"use client";

import { useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  highlighted?: boolean;
}

/**
 * Cult UI / 21st.dev-inspired crisp architectural surface card with emerald spotlight.
 * Layout/padding classes (`space-y-*`, `flex`, `gap-*`, `p-*`) are forwarded to
 * the inner content wrapper so direct children receive spacing and flex alignment.
 */
export function SpotlightCard({
  children,
  className,
  highlighted = false,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        "relative h-full overflow-hidden rounded-xl border bg-[var(--surface)] transition-colors duration-200",
        highlighted
          ? "border-[var(--accent)]/60 bg-[var(--surface-elevated)] shadow-[0_0_32px_rgba(16,185,129,0.08)]"
          : "border-[var(--border)] hover:border-[var(--border-strong)]"
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-xl transition-opacity duration-300 motion-reduce:hidden"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(340px circle at ${coords.x}px ${coords.y}px, var(--accent-soft), transparent 65%)`,
        }}
      />
      <div className={cn("relative z-10 h-full p-6", className)}>
        {children}
      </div>
    </div>
  );
}
