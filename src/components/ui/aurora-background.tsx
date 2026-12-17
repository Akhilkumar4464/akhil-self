"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface AuroraBackgroundProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Eldora UI-inspired architectural drafting grid with a subtle emerald horizon beam.
 */
export function AuroraBackground({
  children,
  className,
}: AuroraBackgroundProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div className={cn("relative overflow-hidden", className)}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        {/* Subtle architectural drafting grid */}
        <div
          className="absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage:
              "radial-gradient(ellipse 85% 60% at 50% 0%, #000 55%, transparent 100%)",
          }}
        />

        {/* Crisp top emerald horizon glow — understated, non-generic */}
        <motion.div
          animate={
            prefersReduced
              ? undefined
              : {
                  opacity: [0.55, 0.85, 0.55],
                  scaleX: [1, 1.05, 1],
                }
          }
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-40 right-[-10%] h-[420px] w-[720px] rounded-full blur-[130px]"
          style={{
            background:
              "radial-gradient(circle, var(--accent-glow) 0%, transparent 72%)",
          }}
        />

        {/* Top hairline accent rule */}
        <div
          className="absolute inset-x-0 top-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, var(--accent), transparent)",
          }}
        />
      </div>
      {children}
    </div>
  );
}
