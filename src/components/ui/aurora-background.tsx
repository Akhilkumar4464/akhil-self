"use client";

import { motion } from "framer-motion";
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
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255, 255, 255, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.045) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage:
              "radial-gradient(ellipse 85% 60% at 50% 0%, #000 55%, transparent 100%)",
          }}
        />

        <motion.div
          animate={{
            opacity: [0.55, 0.85, 0.55],
            scaleX: [1, 1.05, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="motion-reduce:animate-none absolute -top-40 right-[-10%] h-[420px] w-[720px] rounded-full blur-[130px]"
          style={{
            background:
              "radial-gradient(circle, var(--accent-glow) 0%, transparent 72%)",
          }}
        />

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
