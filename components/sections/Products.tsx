import type { SiteContent } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

export function Products({ products }: { products: SiteContent["products"] }) {
  return (
    <Section id="products" eyebrow={products.eyebrow} title={products.title} intro={products.intro}>
      <ul className="grid gap-5 md:grid-cols-2">
        {products.items.map((p, i) => (
          <Reveal as="li" key={p.title} delay={i * 0.08} className="h-full">
            <article className="border-line bg-panel flex h-full flex-col rounded-[var(--radius-card)] border p-7 md:p-8">
              <p className="text-amber text-sm font-medium">{products.badge}</p>
              <h3 className="mt-3 text-2xl font-semibold">{p.title}</h3>
              <p className="text-muted mt-3 text-[17px] leading-relaxed">{p.text}</p>
            </article>
          </Reveal>
        ))}
      </ul>
      <p className="mt-8 text-sm">
        <a
          href="#contact"
          className="text-muted hover:text-mint underline underline-offset-4 transition-colors"
        >
          {products.interest}
        </a>
      </p>
    </Section>
  );
}
