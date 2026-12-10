import { IconCheck } from "@tabler/icons-react";
import type { SiteContent } from "@/content/site";
import { getIcon } from "@/lib/icons";
import { accentStyle } from "@/lib/accents";
import { IconTile } from "@/components/ui/IconTile";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SpotlightGroup } from "@/components/ui/SpotlightGroup";

export function Services({ services }: { services: SiteContent["services"] }) {
  return (
    <Section
      id="services"
      tone="panel"
      eyebrow={services.eyebrow}
      title={services.title}
      intro={services.intro}
    >
      <SpotlightGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.items.map((s, i) => (
          <Reveal as="li" key={s.title} delay={(i % 3) * 0.06} className="h-full">
            <article
              style={accentStyle(i)}
              className="spotlight accent-edge group border-line bg-bg relative flex h-full flex-col rounded-[var(--radius-card)] border p-6 transition-colors"
            >
              <IconTile
                icon={getIcon(s.icon)}
                className="transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
              />
              <h3 className="mt-5 text-xl font-semibold">{s.title}</h3>
              <p className="text-muted mt-2 leading-relaxed">{s.summary}</p>
              <ul className="border-line mt-5 space-y-2.5 border-t pt-5">
                {s.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-[15px]">
                    <IconCheck
                      size={18}
                      className="accent-text mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </SpotlightGroup>
    </Section>
  );
}
