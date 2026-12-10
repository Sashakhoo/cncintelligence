import type { SiteContent } from "@/content/site";
import { getIcon } from "@/lib/icons";
import { accentStyle } from "@/lib/accents";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

export function Industries({ industries }: { industries: SiteContent["industries"] }) {
  return (
    <Section
      id="industries"
      tone="panel"
      eyebrow={industries.eyebrow}
      title={industries.title}
      intro={industries.intro}
    >
      <ul className="flex flex-wrap gap-3">
        {industries.items.map((item, i) => {
          const I = getIcon(item.icon);
          return (
            <Reveal
              as="li"
              key={item.label}
              delay={i * 0.05}
              style={accentStyle(i)}
              className="group border-line bg-bg inline-flex min-h-12 items-center gap-2.5 rounded-full border py-2 pr-5 pl-2.5 text-[15px] transition-colors hover:[border-color:color-mix(in_srgb,var(--accent)_60%,transparent)]"
            >
              <span className="accent-tint group-hover:text-on-mint inline-flex size-8 items-center justify-center rounded-full transition-[background-color,color,transform] duration-300 group-hover:rotate-[-8deg] group-hover:[background-color:var(--accent)]">
                <I size={18} stroke={1.75} aria-hidden="true" />
              </span>
              {item.label}
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
