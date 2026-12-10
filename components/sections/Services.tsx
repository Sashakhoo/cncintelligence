import type { SiteContent } from "@/content/site";
import { getIcon } from "@/lib/icons";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

/** Hairline grid of tall panels, like an exhibit wall. */
export function Services({ services }: { services: SiteContent["services"] }) {
  return (
    <Section id="services" eyebrow={services.eyebrow} title={services.title} intro={services.intro}>
      <ul className="border-line grid overflow-hidden rounded-[var(--radius-card)] border sm:grid-cols-2 lg:grid-cols-3">
        {services.items.map((s, i) => {
          const Icon = getIcon(s.icon);
          return (
            <Reveal
              as="li"
              key={s.title}
              delay={(i % 3) * 0.06}
              className="border-line bg-panel/70 -mt-px -ml-px flex min-h-[18rem] flex-col border-t border-l p-7"
            >
              <Icon size={28} stroke={1.25} aria-hidden="true" className="text-mint" />
              <h3 className="mt-auto pt-10 text-xl font-semibold">{s.title}</h3>
              <p className="text-muted mt-2 leading-relaxed">{s.summary}</p>
              <p className="label-mono text-muted mt-5 leading-relaxed">
                <span className="sr-only">Includes: </span>
                {s.bullets.join(" · ")}
              </p>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
