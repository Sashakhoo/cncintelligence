import type { ReactNode } from "react";
import { accentStyle, sectionAccents } from "@/lib/accents";
import { cn } from "./cn";
import { Reveal } from "./Reveal";

type SectionProps = {
  id: string;
  tone?: "bg" | "panel" | "navy";
  eyebrow?: string;
  title?: string;
  intro?: string;
  children: ReactNode;
  className?: string;
};

/** Full-width band with a centred container and an editorial, centred heading block. */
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
        "relative py-24 md:py-32",
        tone === "navy" && "theme-navy",
        tone === "panel" && "border-line border-y",
        className,
      )}
    >
      <div className="container-site relative">
        {title && (
          <Reveal className="mx-auto mb-14 max-w-3xl text-center md:mb-20">
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            <h2 id={headingId} className="heading-section">
              {title}
            </h2>
            {intro && <p className="text-muted mx-auto mt-6 text-lg leading-relaxed">{intro}</p>}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}

/** Small mono caption on a hairline, set above a section headline. */
export function Eyebrow({
  children,
  align = "center",
}: {
  children: ReactNode;
  align?: "center" | "start";
}) {
  return (
    <p
      className={cn(
        "label-mono text-muted mb-6 max-w-none",
        align === "center" ? "rule-caption" : "",
      )}
    >
      {children}
    </p>
  );
}
