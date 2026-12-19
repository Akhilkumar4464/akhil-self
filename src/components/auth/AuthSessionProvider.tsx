"use client";

import { SessionProvider } from "next-auth/react";

/**
 * Provides client-side session state without opting static pages into dynamic SSR.
 */
export function AuthSessionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <SessionProvider>{children}</SessionProvider>;
}
