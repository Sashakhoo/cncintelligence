import type { SiteContent } from "@/content/site";
import { getIcon } from "@/lib/icons";
import { accentStyle } from "@/lib/accents";
import { Badge } from "@/components/ui/Badge";
import { IconTile } from "@/components/ui/IconTile";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SpotlightGroup } from "@/components/ui/SpotlightGroup";

export function Products({ products }: { products: SiteContent["products"] }) {
  return (
    <Section id="products" eyebrow={products.eyebrow} title={products.title} intro={products.intro}>
      <SpotlightGroup className="grid gap-5 md:grid-cols-2">
        {products.items.map((p, i) => (
          <Reveal as="li" key={p.title} delay={i * 0.08} className="h-full">
            <article
              style={accentStyle(i === 0 ? "mint" : "sky")}
              className="spotlight accent-edge border-line bg-panel shadow-deep relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border p-7 md:p-8"
            >
              <div
                aria-hidden="true"
                className="accent-bg pointer-events-none absolute -top-24 -right-24 size-56 rounded-full opacity-[0.1] blur-3xl"
              />
              <div className="flex items-start justify-between gap-4">
                <IconTile icon={getIcon(p.icon)} />
                <Badge className="[--accent:var(--color-amber)]">
                  <span aria-hidden="true" className="relative flex size-1.5">
                    <span className="accent-bg absolute inline-flex size-full animate-ping rounded-full opacity-70 motion-reduce:hidden" />
                    <span className="accent-bg relative inline-flex size-1.5 rounded-full" />
                  </span>
                  {products.badge}
                </Badge>
              </div>
              <h3 className="mt-6 text-2xl font-semibold">{p.title}</h3>
              <p className="text-muted mt-3 text-[17px] leading-relaxed">{p.text}</p>
            </article>
          </Reveal>
        ))}
      </SpotlightGroup>
      <p className="mt-8 text-sm">
        <a
          href="#contact"
          className="text-muted hover:text-mint underline decoration-[#22302f] underline-offset-4 transition-colors"
        >
          {products.interest}
        </a>
      </p>
    </Section>
  );
}
