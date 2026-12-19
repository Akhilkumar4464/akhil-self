"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Github,
  LayoutDashboard,
  Linkedin,
  LogIn,
  LogOut,
  MessageCircle,
  Phone,
  Terminal,
  UserPlus,
} from "lucide-react";
import { signOut, useSession } from "next-auth/react";
import { AnimatedNavLinks } from "@/components/ui/animated-tabs";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * Sticky studio header with scroll-synced active section tracking
 * and an advanced kinetic full-viewport mobile menu.
 */
export function Navbar() {
  const { data: session, status } = useSession();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const isAuthenticated = status === "authenticated" && Boolean(session?.user);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track currently visible section for both desktop & mobile nav highlights
  useEffect(() => {
    const sectionIds = siteConfig.navLinks.map((link) =>
      link.href.replace("#", "")
    );
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Body scroll-lock + Escape key handling when mobile menu is open
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 768) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [isOpen]);

  const handleMobileNavClick = (href: string) => {
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-colors duration-200",
          isScrolled || isOpen
            ? "border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <a
            href="#top"
            onClick={() => setIsOpen(false)}
            className="group flex items-center gap-2.5 rounded-lg py-1 pr-2"
            aria-label={`${siteConfig.brandName} — Back to top`}
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--accent)]/40 bg-[var(--accent-soft)] text-[var(--accent-bright)] transition-colors group-hover:border-[var(--accent)]">
              <Terminal className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="font-display text-base font-bold tracking-tight text-[var(--fg)]">
              {siteConfig.brandName}
            </span>
          </a>

          <AnimatedNavLinks
            items={siteConfig.navLinks}
            activeHref={activeHref}
            className="hidden md:flex"
          />

          <div className="hidden items-center gap-2.5 md:flex">
            {isAuthenticated ? (
              <>
                <Link
                  href="/dashboard"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-2 text-xs font-semibold text-[var(--fg)] transition-colors hover:border-[var(--accent)]"
                >
                  <LayoutDashboard
                    className="h-3.5 w-3.5 text-[var(--accent-bright)]"
                    aria-hidden="true"
                  />
                  Dashboard
                </Link>
                <button
                  type="button"
                  onClick={() => signOut({ callbackUrl: "/" })}
                  aria-label="Logout"
                  title="Logout"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs font-semibold text-[var(--muted)] transition-colors hover:border-red-500/50 hover:text-red-300"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  Logout
                </button>
              </>
            ) : (
              <Link
                href="/login"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--fg)] transition-colors hover:border-[var(--accent)]"
              >
                <LogIn
                  className="h-3.5 w-3.5 text-[var(--accent-bright)]"
                  aria-hidden="true"
                />
                Sign In
              </Link>
            )}

            <MagneticButton
              href="#contact"
              className="min-h-[40px] px-4 py-2 text-xs sm:text-sm"
            >
              Get a Free Quote
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </MagneticButton>
          </div>

          {/* Animated Morphing Hamburger Trigger (Mobile) */}
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-controls="mobile-nav-overlay"
            aria-label={
              isOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className={cn(
              "relative inline-flex h-10 items-center gap-2 rounded-lg border px-3 text-xs font-semibold transition-colors md:hidden",
              isOpen
                ? "border-[var(--accent)]/60 bg-[var(--accent-soft)] text-[var(--accent-bright)]"
                : "border-[var(--border-strong)] bg-[var(--surface)] text-[var(--fg)] hover:border-[var(--accent)]"
            )}
          >
            <span className="font-mono-tech uppercase tracking-wider">
              {isOpen ? "Close" : "Menu"}
            </span>
            <span
              aria-hidden="true"
              className="relative flex h-4 w-4 flex-col items-center justify-center"
            >
              <motion.span
                animate={
                  isOpen
                    ? { rotate: 45, y: 0 }
                    : { rotate: 0, y: -4 }
                }
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="absolute h-[1.75px] w-4 rounded-full bg-current"
              />
              <motion.span
                animate={
                  isOpen
                    ? { opacity: 0, scaleX: 0 }
                    : { opacity: 1, scaleX: 1 }
                }
                transition={{ duration: 0.18 }}
                className="absolute h-[1.75px] w-4 rounded-full bg-current"
              />
              <motion.span
                animate={
                  isOpen
                    ? { rotate: -45, y: 0 }
                    : { rotate: 0, y: 4 }
                }
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="absolute h-[1.75px] w-4 rounded-full bg-current"
              />
            </span>
          </button>
        </div>
      </header>

      {/* Advanced Full-Viewport Animated Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            style={{ top: "64px", backgroundColor: "#060709" }}
            className="fixed right-0 bottom-0 left-0 z-50 overflow-y-auto border-t border-[var(--border)] bg-[#060709] md:hidden"
          >
            {/* Subtle ambient grid & emerald glow inside menu */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
            >
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px)",
                  backgroundSize: "48px 48px",
                }}
              />
              <div
                className="absolute -top-24 -right-24 h-72 w-72 rounded-full blur-[110px]"
                style={{
                  background:
                    "radial-gradient(circle, rgba(16, 185, 129, 0.18) 0%, transparent 70%)",
                }}
              />
            </div>

            <div className="relative z-10 mx-auto flex min-h-full max-w-lg flex-col justify-between gap-8 px-5 py-7">
              {/* Top live studio status */}
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: 0.06 }}
                className="flex items-center justify-between border-b border-[var(--border)] pb-4"
              >
                <span className="font-mono-tech inline-flex items-center gap-2 text-[11px] uppercase tracking-wider text-[var(--accent-bright)]">
                  <span className="h-2 w-2 rounded-full bg-[var(--accent-bright)]" />
                  Available for New Builds
                </span>
                <span className="font-mono-tech text-[11px] text-[var(--muted)]">
                  NEEMRANA · REMOTE
                </span>
              </motion.div>

              {/* Staggered Kinetic Navigation Links */}
              <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
                {siteConfig.navLinks.map((item, index) => {
                  const isActive = activeHref === item.href;

                  return (
                    <motion.button
                      key={item.href}
                      type="button"
                      onClick={() => handleMobileNavClick(item.href)}
                      initial={{ opacity: 0, x: -18 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{
                        duration: 0.34,
                        delay: 0.08 + index * 0.045,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      whileTap={{ scale: 0.985 }}
                      className={cn(
                        "group flex min-h-[54px] w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition-colors",
                        isActive
                          ? "border-[var(--accent)]/45 bg-[var(--accent-soft)]"
                          : "border-[var(--border)] bg-[var(--surface)]/70 hover:border-[var(--border-strong)] hover:bg-[var(--surface-elevated)]"
                      )}
                    >
                      <div className="flex items-center gap-3.5">
                        <span
                          className={cn(
                            "font-mono-tech text-xs font-semibold",
                            isActive
                              ? "text-[var(--accent-bright)]"
                              : "text-[var(--muted)]"
                          )}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="font-display text-xl font-bold tracking-tight text-[var(--fg)]">
                          {item.label}
                        </span>
                      </div>

                      <span
                        className={cn(
                          "inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
                          isActive
                            ? "border-[var(--accent)]/40 bg-[var(--bg)]/60 text-[var(--accent-bright)]"
                            : "border-[var(--border)] bg-[var(--bg)]/50 text-[var(--muted)] group-hover:text-[var(--fg)]"
                        )}
                      >
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </motion.button>
                  );
                })}
              </nav>

              {/* Kinetic CTA + Quick Connect Footer */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{
                  duration: 0.34,
                  delay: 0.32,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="space-y-4 border-t border-[var(--border)] pt-5"
              >
                <div className="grid grid-cols-1 gap-2.5">
                  {isAuthenticated ? (
                    <div className="grid grid-cols-2 gap-2.5">
                      <Link
                        href="/dashboard"
                        onClick={() => setIsOpen(false)}
                        className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-bright)]"
                      >
                        <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                        Dashboard
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          setIsOpen(false);
                          signOut({ callbackUrl: "/" });
                        }}
                        className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--muted)] hover:border-red-500/50 hover:text-red-300"
                      >
                        <LogOut className="h-4 w-4" aria-hidden="true" />
                        Logout
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-2.5">
                      <Link
                        href="/login"
                        onClick={() => setIsOpen(false)}
                        className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent)]"
                      >
                        <LogIn
                          className="h-4 w-4 text-[var(--accent-bright)]"
                          aria-hidden="true"
                        />
                        Sign In
                      </Link>
                      <Link
                        href="/register"
                        onClick={() => setIsOpen(false)}
                        className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent)]"
                      >
                        <UserPlus
                          className="h-4 w-4 text-[var(--accent-bright)]"
                          aria-hidden="true"
                        />
                        Register
                      </Link>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => handleMobileNavClick("#contact")}
                    className="relative inline-flex min-h-[48px] w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-fg)] shadow-[0_0_24px_rgba(16,185,129,0.2)] transition-colors hover:bg-[var(--accent-bright)]"
                  >
                    <span
                      aria-hidden="true"
                      className="animate-shimmer-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent motion-reduce:hidden"
                    />
                    <span className="relative z-10 inline-flex items-center gap-2">
                      Get a Free Quote
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>

                  <a
                    href={siteConfig.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--fg)] transition-colors hover:border-[var(--accent)]"
                  >
                    <MessageCircle
                      className="h-4 w-4 text-[var(--accent-bright)]"
                      aria-hidden="true"
                    />
                    Chat on WhatsApp
                  </a>
                </div>

                <div className="flex items-center justify-between pt-1 text-xs text-[var(--muted)]">
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="inline-flex items-center gap-1.5 hover:text-[var(--fg)]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[var(--accent-bright)]" aria-hidden="true" />
                    {siteConfig.contact.phoneDisplay}
                  </a>

                  <div className="flex items-center gap-3">
                    <a
                      href={siteConfig.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-2 text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--fg)]"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href={siteConfig.links.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-2 text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--fg)]"
                    >
                      <Linkedin className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
