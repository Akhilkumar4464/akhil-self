"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface TextEffectProps {
  children: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  id?: string;
  className?: string;
  delay?: number;
  stagger?: number;
}

/**
 * Motion Primitives-style smooth per-word entrance for headlines and taglines.
 * MotionConfig reducedMotion="user" handles reduced-motion cleanly without SSR mismatch.
 */
export function TextEffect({
  children,
  as = "p",
  id,
  className,
  delay = 0,
  stagger = 0.035,
}: TextEffectProps) {
  const words = children.split(" ");
  const Tag = as;

  return (
    <Tag id={id} className={cn("inline-block", className)}>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true" className="inline">
        {words.map((word, index) => (
          <motion.span
            key={`${word}-${index}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.4,
              delay: delay + index * stagger,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="inline-block"
          >
            {word}
            {index < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        ))}
      </span>
    </Tag>
  );
}
