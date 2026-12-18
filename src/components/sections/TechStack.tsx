import {
  ArrowUpRight,
  Atom,
  Bot,
  Cloud,
  Code2,
  Cpu,
  Database,
  Palette,
  Server,
} from "lucide-react";
import { InView } from "@/components/ui/in-view";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { StaggerContainer, StaggerItem } from "@/components/ui/stagger-grid";
import { siteConfig } from "@/config/site";

const techIcons: Record<string, React.ReactNode> = {
  React: <Atom className="h-5 w-5" aria-hidden="true" />,
  "Next.js": <Cpu className="h-5 w-5" aria-hidden="true" />,
  TypeScript: <Code2 className="h-5 w-5" aria-hidden="true" />,
  "Node.js": <Server className="h-5 w-5" aria-hidden="true" />,
  MongoDB: <Database className="h-5 w-5" aria-hidden="true" />,
  "Tailwind CSS": <Palette className="h-5 w-5" aria-hidden="true" />,
  Vercel: <Cloud className="h-5 w-5" aria-hidden="true" />,
  "OpenAI / Gemini APIs": <Bot className="h-5 w-5" aria-hidden="true" />,
};

/**
 * Tech Stack animated grid built with Cult UI spotlight tiles and Motion Primitives stagger.
 */
export function TechStack() {
  return (
    <section
      id="tech-stack"
      aria-labelledby="tech-stack-heading"
      className="border-b border-[var(--border)] bg-[var(--surface)]/50"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <InView className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <span className="font-mono-tech inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[var(--accent-bright)]">
              <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
              Tech Stack
            </span>
            <h2
              id="tech-stack-heading"
              className="font-display text-2xl font-bold tracking-tight text-[var(--fg)] sm:text-4xl"
            >
              Modern Tools Chosen for Speed &amp; Long-Term Reliability
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[var(--muted)]">
            A proven, maintainable stack — no fragile plugins or bloated page
            builders slowing down your customers.
          </p>
        </InView>

        <StaggerContainer className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {siteConfig.techStack.map((tech) => (
            <StaggerItem key={tech.name} className="h-full">
              <SpotlightCard className="flex h-full flex-col justify-between gap-4 p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--accent)]/30 bg-[var(--accent-soft)] text-[var(--accent-bright)]">
                    {techIcons[tech.name] ?? (
                      <Code2 className="h-5 w-5" aria-hidden="true" />
                    )}
                  </span>
                  <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--muted)]">
                    {tech.category}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-base font-bold text-[var(--fg)]">
                    {tech.name}
                  </h3>
                  <p className="mt-1 text-xs text-[var(--muted)]">
                    {tech.benefit}
                  </p>
                </div>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <InView delay={0.1} className="mt-8 flex justify-end">
          <MagneticButton href="#contact" variant="secondary" shimmer={false}>
            Have a stack or project in mind? Get a Free Quote
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </MagneticButton>
        </InView>
      </div>
    </section>
  );
}
