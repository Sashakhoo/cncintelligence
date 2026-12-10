import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";
import type { SiteContent } from "@/content/site";
import { getIcon } from "@/lib/icons";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

/** Hairline grid of tall panels, like an exhibit wall. */
export function Services({ services }: { services: SiteContent["services"] }) {
  return (
    <Section id="services" eyebrow={services.eyebrow} title={services.title} intro={services.intro}>
      <ul className="border-line grid overflow-hidden rounded-[var(--radius-card)] border sm:grid-cols-2 lg:grid-cols-6">
        {services.items.map((s, i) => {
          const Icon = getIcon(s.icon);
          return (
            <Reveal
              as="li"
              key={s.title}
              delay={(i % 3) * 0.06}
              className={`border-line bg-panel/70 group hover:bg-panel relative -mt-px -ml-px flex min-h-[18rem] flex-col border-t border-l p-7 transition-colors ${i >= 3 ? "lg:col-span-3" : "lg:col-span-2"} ${i === services.items.length - 1 ? "sm:col-span-2" : ""}`}
            >
              <Icon size={28} stroke={1.25} aria-hidden="true" className="text-mint" />
              <h3 className="mt-auto pt-10 text-xl font-semibold">
                <Link href={`/${s.slug}`} className="after:absolute after:inset-0">
                  {s.title}
                </Link>
              </h3>
              <p className="text-muted mt-2 leading-relaxed">{s.summary}</p>
              <p className="label-mono text-muted mt-5 leading-relaxed">
                <span className="sr-only">Includes: </span>
                {s.bullets.join(" · ")}
              </p>
              <span
                aria-hidden="true"
                className="text-mint mt-6 inline-flex items-center gap-1.5 text-sm font-semibold"
              >
                {services.more}
                <IconArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </span>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
