import type { SiteContent } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

/** Plain two-column list: reads like a menu of services, not a wall of cards. */
export function Services({ services }: { services: SiteContent["services"] }) {
  return (
    <Section
      id="services"
      tone="panel"
      eyebrow={services.eyebrow}
      title={services.title}
      intro={services.intro}
    >
      <ul className="grid gap-x-14 md:grid-cols-2">
        {services.items.map((s, i) => (
          <Reveal
            as="li"
            key={s.title}
            delay={(i % 2) * 0.05}
            className="border-line border-t py-7"
          >
            <h3 className="text-xl font-semibold">{s.title}</h3>
            <p className="text-muted mt-2 leading-relaxed">{s.summary}</p>
            <p className="mt-3 text-[15px]">
              <span className="sr-only">Includes: </span>
              {s.bullets.join(" · ")}
            </p>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
