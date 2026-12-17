"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: "primary" | "secondary";
  shimmer?: boolean;
  className?: string;
  ariaLabel?: string;
  target?: string;
  rel?: string;
}

/**
 * Eldora UI-inspired magnetic CTA button with crisp emerald contrast.
 * Uses CSS `motion-reduce:hidden` for shimmer so SSR and client DOM stay identical.
 */
export function MagneticButton({
  children,
  href,
  onClick,
  type = "button",
  variant = "primary",
  shimmer = true,
  className,
  ariaLabel,
  target,
  rel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const rect = ref.current.getBoundingClientRect();
    const relX = event.clientX - (rect.left + rect.width / 2);
    const relY = event.clientY - (rect.top + rect.height / 2);
    setOffset({ x: relX * 0.14, y: relY * 0.18 });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const baseClasses = cn(
    "relative inline-flex min-h-[44px] items-center justify-center gap-2 overflow-hidden rounded-lg px-5 py-3 text-sm font-semibold tracking-tight transition-colors",
    variant === "primary"
      ? "bg-[var(--accent)] text-[var(--accent-fg)] shadow-[0_0_24px_rgba(16,185,129,0.2)] hover:bg-[var(--accent-bright)]"
      : "border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--fg)] hover:border-[var(--accent)] hover:bg-[var(--surface-elevated)]",
    className
  );

  const innerContent = (
    <>
      {shimmer && variant === "primary" && (
        <span
          aria-hidden="true"
          className="animate-shimmer-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent motion-reduce:hidden"
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </>
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 280, damping: 20, mass: 0.4 }}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          aria-label={ariaLabel}
          target={target}
          rel={rel}
          className={baseClasses}
        >
          {innerContent}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          aria-label={ariaLabel}
          className={baseClasses}
        >
          {innerContent}
        </button>
      )}
    </motion.div>
  );
}
