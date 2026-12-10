import type { SiteContent } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

/** Numbered rows with a big step number: a simple, readable sequence. */
export function Process({ process }: { process: SiteContent["process"] }) {
  return (
    <Section id="how-we-work" eyebrow={process.eyebrow} title={process.title} intro={process.intro}>
      <ol className="max-w-4xl">
        {process.steps.map((step, i) => (
          <Reveal
            as="li"
            key={step.title}
            delay={i * 0.06}
            className="border-line grid grid-cols-[3.5rem_1fr] gap-x-4 border-t py-7 sm:grid-cols-[5rem_1fr_9rem]"
          >
            <span className="font-display text-mint text-4xl leading-none font-semibold sm:text-5xl">
              {i + 1}
            </span>
            <div>
              <h3 className="text-xl font-semibold">{step.title}</h3>
              <p className="text-muted mt-2 max-w-xl leading-relaxed">{step.text}</p>
            </div>
            <p className="text-muted col-start-2 mt-3 text-sm sm:col-start-3 sm:mt-1 sm:text-right">
              {step.meta}
            </p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
