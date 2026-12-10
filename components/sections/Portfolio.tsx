import type { SiteContent } from "@/content/site";
import { getIcon } from "@/lib/icons";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

/** Selected use cases. Status labels keep real engagements apart from capability examples. */
export function Portfolio({ portfolio }: { portfolio: SiteContent["portfolio"] }) {
  return (
    <Section
      id="portfolio"
      tone="panel"
      eyebrow={portfolio.eyebrow}
      title={portfolio.title}
      intro={portfolio.intro}
    >
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
        {portfolio.items.map((c, i) => {
          const Icon = getIcon(c.icon);
          const real = c.status === "engagement";
          return (
            <Reveal
              as="li"
              key={c.title}
              delay={(i % 3) * 0.06}
              className={`border-line bg-bg flex flex-col rounded-[var(--radius-card)] border p-6 md:p-7 ${
                i < 3 ? "lg:col-span-2" : "lg:col-span-3"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <span className="border-line bg-panel text-mint flex size-11 items-center justify-center rounded-[var(--radius-control)] border">
                  <Icon size={22} stroke={1.5} aria-hidden="true" />
                </span>
                <span
                  className={`label-mono rounded-full border px-2.5 py-1 ${
                    real ? "border-mint/50 text-mint bg-mint-tint" : "border-line text-muted"
                  }`}
                >
                  {portfolio.statusLabels[c.status as keyof typeof portfolio.statusLabels]}
                </span>
              </div>
              <h3 className="font-display mt-5 text-3xl leading-tight">{c.title}</h3>
              <p className="text-muted mt-1 text-sm">{c.sector}</p>

              <dl className="mt-6 space-y-4 text-[15px] leading-relaxed">
                <div>
                  <dt className="label-mono text-amber">{portfolio.problemLabel}</dt>
                  <dd className="text-muted mt-1">{c.problem}</dd>
                </div>
                <div>
                  <dt className="label-mono text-mint">{portfolio.solutionLabel}</dt>
                  <dd className="mt-1">{c.solution}</dd>
                </div>
              </dl>

              <p className="sr-only">{portfolio.capabilitiesLabel}:</p>
              <ul className="mt-6 flex flex-wrap gap-1.5">
                {c.capabilities.map((cap) => (
                  <li
                    key={cap}
                    className="border-line bg-panel rounded-full border px-2.5 py-1 text-[13px]"
                  >
                    {cap}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-6">
                <p className="label-mono text-muted border-line border-t pt-4">
                  {portfolio.statusNotes[c.status as keyof typeof portfolio.statusNotes]}
                </p>
              </div>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
