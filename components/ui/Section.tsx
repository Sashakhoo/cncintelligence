import type { ReactNode } from "react";
import { accentStyle, sectionAccents } from "@/lib/accents";
import { cn } from "./cn";
import { Reveal } from "./Reveal";

type SectionProps = {
  id: string;
  tone?: "bg" | "panel";
  eyebrow?: string;
  title?: string;
  intro?: string;
  children: ReactNode;
  className?: string;
};

/** Full-width band with a centered 1240px container and an optional heading block. */
export function Section({
  id,
  tone = "bg",
  eyebrow,
  title,
  intro,
  children,
  className,
}: SectionProps) {
  const headingId = `${id}-title`;
  return (
    <section
      id={id}
      aria-labelledby={title ? headingId : undefined}
      style={accentStyle(sectionAccents[id] ?? "mint")}
      className={cn(
        "section-glow border-line relative py-20 md:py-28",
        tone === "panel" ? "bg-panel border-y" : "bg-bg",
        className,
      )}
    >
      <div className="container-site relative">
        {title && (
          <Reveal className="mb-12 max-w-2xl md:mb-14">
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            <h2 id={headingId} className="text-3xl font-semibold md:text-[2.5rem] md:leading-[1.1]">
              {title}
            </h2>
            {intro && <p className="text-muted mt-4 text-lg leading-relaxed">{intro}</p>}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="accent-text mb-3 font-mono text-xs font-medium tracking-[0.14em] uppercase">
      <span aria-hidden="true">{"// "}</span>
      {children}
      <span aria-hidden="true" className="eyebrow-caret ml-1 opacity-80">
        _
      </span>
    </p>
  );
}
