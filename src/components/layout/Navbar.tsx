"use client";

import { useEffect, useState } from "react";
import { Drawer } from "@heroui/react";
import { ArrowUpRight, Menu, MessageCircle, Terminal, X } from "lucide-react";
import { AnimatedNavLinks } from "@/components/ui/animated-tabs";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * Sticky studio header with Motion Primitives hover indicator and HeroUI mobile Drawer.
 */
export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleMobileNavClick = (href: string) => {
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-colors duration-200",
        isScrolled
          ? "border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a
          href="#top"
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
          className="hidden md:flex"
        />

        <div className="hidden items-center gap-3 md:flex">
          <MagneticButton
            href="#contact"
            className="min-h-[40px] px-4 py-2 text-xs sm:text-sm"
          >
            Get a Free Quote
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </MagneticButton>
        </div>

        {/* Mobile menu via HeroUI Drawer */}
        <div className="flex items-center md:hidden">
          <Drawer isOpen={isOpen} onOpenChange={setIsOpen}>
            <Drawer.Trigger
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--fg)] transition-colors hover:border-[var(--accent)]"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </Drawer.Trigger>

            <Drawer.Backdrop variant="blur" isDismissable>
              <Drawer.Content
                placement="right"
                className="w-[85vw] max-w-sm border-l border-[var(--border)] bg-[var(--bg)] text-[var(--fg)]"
              >
                <Drawer.Dialog className="flex h-full flex-col justify-between p-6">
                  <div>
                    <Drawer.Header className="flex items-center justify-between border-b border-[var(--border)] pb-4">
                      <Drawer.Heading className="font-display text-base font-bold tracking-tight text-[var(--fg)]">
                        {siteConfig.brandName}
                      </Drawer.Heading>
                      <Drawer.CloseTrigger
                        aria-label="Close navigation menu"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--fg)]"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </Drawer.CloseTrigger>
                    </Drawer.Header>

                    <Drawer.Body className="py-6">
                      <nav
                        aria-label="Mobile navigation"
                        className="flex flex-col gap-1.5"
                      >
                        {siteConfig.navLinks.map((item) => (
                          <button
                            key={item.href}
                            type="button"
                            onClick={() => handleMobileNavClick(item.href)}
                            className="flex min-h-[44px] w-full items-center justify-between rounded-lg border border-transparent px-3 text-left text-base font-medium text-[var(--fg)] transition-colors hover:border-[var(--border)] hover:bg-[var(--surface)]"
                          >
                            <span>{item.label}</span>
                            <ArrowUpRight
                              className="h-4 w-4 text-[var(--muted)]"
                              aria-hidden="true"
                            />
                          </button>
                        ))}
                      </nav>
                    </Drawer.Body>
                  </div>

                  <Drawer.Footer className="flex flex-col gap-3 border-t border-[var(--border)] pt-5">
                    <a
                      href="#contact"
                      onClick={() => setIsOpen(false)}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-fg)] transition-colors hover:bg-[var(--accent-bright)]"
                    >
                      Get a Free Quote
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href={siteConfig.contact.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--fg)] transition-colors hover:border-[var(--accent)]"
                    >
                      <MessageCircle
                        className="h-4 w-4 text-[var(--accent-bright)]"
                        aria-hidden="true"
                      />
                      Chat on WhatsApp
                    </a>
                  </Drawer.Footer>
                </Drawer.Dialog>
              </Drawer.Content>
            </Drawer.Backdrop>
          </Drawer>
        </div>
      </div>
    </header>
  );
}
