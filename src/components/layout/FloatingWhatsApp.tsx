"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

/**
 * Persistent bottom-right WhatsApp conversion CTA.
 */
export function FloatingWhatsApp() {
  return (
    <motion.a
      href={siteConfig.contact.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.3 }}
      whileHover={{ y: -2 }}
      className="fixed right-4 bottom-4 z-50 inline-flex min-h-[46px] items-center gap-2.5 rounded-full border border-[var(--accent)]/50 bg-[var(--surface-elevated)] px-4 py-2.5 text-sm font-semibold text-[var(--fg)] shadow-[0_8px_30px_rgba(0,0,0,0.45)] backdrop-blur-md transition-colors hover:border-[var(--accent-bright)] hover:bg-[var(--surface)] sm:right-6 sm:bottom-6"
    >
      <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--accent-bright)] opacity-75" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
      </span>
      <MessageCircle
        className="h-4 w-4 text-[var(--accent-bright)]"
        aria-hidden="true"
      />
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </motion.a>
  );
}
