import type { SiteContent } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

/** Real client work. Only companies that agreed to be named, only outcomes that happened. */
export function Cases({ cases }: { cases: SiteContent["cases"] }) {
  return (
    <Section
      id="clients"
      tone="panel"
      eyebrow={cases.eyebrow}
      title={cases.title}
      intro={cases.intro}
    >
      <ul className="grid gap-6 lg:grid-cols-3">
        {cases.featured.map((c, i) => (
          <Reveal
            as="li"
            key={c.name}
            delay={i * 0.08}
            className="border-line bg-bg flex flex-col rounded-[var(--radius-card)] border p-6 md:p-8"
          >
            <p className="label-mono text-muted">{c.sector}</p>
            <h3 className="font-display mt-3 text-3xl leading-tight">{c.name}</h3>
            <p className="label-mono text-mint mt-3">{cases.tag}</p>

            <h4 className="mt-8 text-sm font-semibold">{cases.challengeLabel}</h4>
            <ul className="text-muted mt-2 space-y-2 text-[15px] leading-relaxed">
              {c.challenge.map((line) => (
                <li key={line} className="border-line border-l-2 pl-3">
                  {line}
                </li>
              ))}
            </ul>

            <h4 className="mt-6 text-sm font-semibold">{cases.solutionLabel}</h4>
            <ul className="mt-2 space-y-2 text-[15px] leading-relaxed">
              {c.solution.map((line) => (
                <li key={line} className="border-mint border-l-2 pl-3">
                  {line}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ul>

      <Reveal className="mt-16">
        <h3 className="label-mono text-muted text-center">{cases.allTitle}</h3>
        <ul className="border-line mt-6 grid border-t sm:grid-cols-2 lg:grid-cols-3">
          {cases.all.map((c) => (
            <li
              key={c.name}
              className="border-line flex items-baseline justify-between gap-4 border-b py-4 sm:px-4"
            >
              <span className="font-semibold">{c.name}</span>
              <span className="text-muted text-right text-sm">{c.sector}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
