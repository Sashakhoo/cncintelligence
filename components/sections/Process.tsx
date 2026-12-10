import type { SiteContent } from "@/content/site";
import { getIcon } from "@/lib/icons";
import { accentStyle } from "@/lib/accents";

const STEP_ACCENTS = ["mint", "sky", "amber", "coral"] as const;
import { DrawLine } from "@/components/ui/DrawLine";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

export function Process({ process }: { process: SiteContent["process"] }) {
  return (
    <Section id="how-we-work" eyebrow={process.eyebrow} title={process.title} intro={process.intro}>
      <ol className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        {/* Desktop connector: draws in, then a data dot travels along it */}
        <DrawLine className="spectrum-line absolute top-[22px] right-[12%] left-[12%] hidden h-px opacity-70 lg:block">
          <span className="travel-dot absolute top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_12px_#4cc9f0]" />
        </DrawLine>
        {process.steps.map((step, i) => {
          const I = getIcon(step.icon);
          return (
            <Reveal
              as="li"
              key={step.title}
              delay={0.15 + i * 0.15}
              className="group relative"
              style={accentStyle(STEP_ACCENTS[i % STEP_ACCENTS.length] ?? "mint")}
            >
              {/* Mobile connector */}
              {i < process.steps.length - 1 && (
                <DrawLine
                  axis="y"
                  delay={0.3 + i * 0.15}
                  className="accent-bg absolute top-12 bottom-[-1.5rem] left-[22px] w-px opacity-40 md:hidden"
                />
              )}
              <div className="flex gap-4 lg:flex-col lg:items-center lg:text-center">
                <span className="accent-border accent-text bg-bg group-hover:text-on-mint relative z-10 inline-flex size-11 shrink-0 items-center justify-center rounded-full border shadow-[0_0_0_6px_#0b0f10] transition-colors duration-300 group-hover:[background-color:var(--accent)]">
                  <I size={20} stroke={1.75} aria-hidden="true" />
                </span>
                <div className="border-line bg-panel flex-1 rounded-[var(--radius-card)] border p-5 transition-colors group-hover:[border-color:color-mix(in_srgb,var(--accent)_55%,transparent)] lg:w-full">
                  <p className="accent-text font-mono text-xs">
                    {String(i + 1).padStart(2, "0")} · {step.meta}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold">{step.title}</h3>
                  <p className="text-muted mt-2 leading-relaxed">{step.text}</p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </ol>
    </Section>
  );
}
