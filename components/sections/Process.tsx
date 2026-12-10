import type { SiteContent } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

/** Navy story band: four tall panels, one per step, with a large thin step number. */
export function Process({ process }: { process: SiteContent["process"] }) {
  return (
    <Section
      id="how-we-work"
      tone="navy"
      eyebrow={process.eyebrow}
      title={process.title}
      intro={process.intro}
    >
      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {process.steps.map((step, i) => (
          <Reveal
            as="li"
            key={step.title}
            delay={i * 0.08}
            className="border-line bg-panel/60 flex min-h-[19rem] flex-col rounded-[var(--radius-card)] border p-6 lg:min-h-[24rem]"
          >
            <p className="label-mono border-line text-mint w-fit rounded-[3px] border px-2 py-1">
              {step.meta}
            </p>
            <p
              aria-hidden="true"
              className="font-display text-fg mt-6 text-[5.5rem] leading-none tracking-[-0.04em]"
            >
              {i + 1}
              <span className="text-muted text-3xl"> / {process.steps.length}</span>
            </p>
            <div className="mt-auto pt-8">
              <h3 className="text-xl font-semibold">
                <span className="sr-only">Step {i + 1}: </span>
                {step.title}
              </h3>
              <p className="text-muted mt-2 leading-relaxed">{step.text}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
