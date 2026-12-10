import { IconPlus } from "@tabler/icons-react";
import type { SiteContent } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

/**
 * Native <details> accordion: no JS, keyboard accessible, and every answer stays in the
 * HTML for search and answer engines. Mirrors the FAQPage JSON-LD in components/JsonLd.tsx.
 */
export function Faq({ faq }: { faq: SiteContent["faq"] }) {
  return (
    <Section id="faq" eyebrow={faq.eyebrow} title={faq.title} intro={faq.intro}>
      <Reveal className="border-line divide-line bg-panel max-w-3xl divide-y rounded-[var(--radius-card)] border">
        {faq.items.map((item, i) => (
          <details key={item.q} className="group" open={i === 0}>
            <summary className="hover:text-mint flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 transition-colors sm:px-6 [&::-webkit-details-marker]:hidden">
              <h3 className="font-display text-[17px] font-medium">{item.q}</h3>
              <IconPlus
                size={20}
                aria-hidden="true"
                className="text-mint shrink-0 transition-transform duration-200 group-open:rotate-45"
              />
            </summary>
            <p className="text-muted px-5 pb-5 leading-relaxed sm:px-6">{item.a}</p>
          </details>
        ))}
      </Reveal>
    </Section>
  );
}
