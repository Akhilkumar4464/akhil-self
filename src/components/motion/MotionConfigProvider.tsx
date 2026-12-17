"use client";

import { MotionConfig } from "framer-motion";

/**
 * Wraps the application with Framer Motion's user reduced-motion preference.
 */
export function MotionConfigProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
