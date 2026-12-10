import { IconArrowRight } from "@tabler/icons-react";
import type { SiteContent } from "@/content/site";
import { getIcon } from "@/lib/icons";
import { whatsappLink } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { LeadDemo, ReceiptDemo, TrackDemo } from "./ProductDemos";

export function Products({ products }: { products: SiteContent["products"] }) {
  return (
    <Section id="products" eyebrow={products.eyebrow} title={products.title} intro={products.intro}>
      <div className="space-y-24 md:space-y-32">
        {products.items.map((p, i) => {
          const Icon = getIcon(p.icon);
          const href = whatsappLink(`Hi CNC Intelligence, I'd like early access to ${p.title}.`);
          return (
            <article
              key={p.id}
              aria-labelledby={`product-${p.id}`}
              className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16"
            >
              <Reveal className={`min-w-0 ${i % 2 ? "lg:order-2" : ""}`}>
                <p className="label-mono text-amber flex items-center gap-2">
                  <span className="bg-amber size-1.5 animate-pulse rounded-full" />
                  {p.status}
                </p>
                <h3
                  id={`product-${p.id}`}
                  className="font-display mt-4 flex items-center gap-3 text-4xl leading-none sm:gap-4 sm:text-5xl md:text-6xl"
                >
                  <span className="border-line bg-panel text-mint flex size-11 shrink-0 items-center justify-center rounded-[var(--radius-card)] border sm:size-14">
                    <Icon size={30} stroke={1.4} aria-hidden="true" />
                  </span>
                  {p.title}
                </h3>
                <p className="mt-6 text-2xl leading-snug font-semibold">{p.tagline}</p>
                <p className="text-muted mt-4 text-lg leading-relaxed">{p.text}</p>

                <h4 className="label-mono text-muted mt-10">{products.featuresLabel}</h4>
                <ul className="mt-4 grid gap-x-6 gap-y-5 sm:grid-cols-2">
                  {p.features.map((f) => {
                    const FIcon = getIcon(f.icon);
                    return (
                      <li key={f.title} className="flex gap-3">
                        <FIcon
                          size={22}
                          stroke={1.5}
                          aria-hidden="true"
                          className="text-mint mt-0.5 shrink-0"
                        />
                        <div>
                          <p className="font-semibold">{f.title}</p>
                          <p className="text-muted mt-1 text-[15px] leading-relaxed">{f.text}</p>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                <a
                  href={href ?? "#contact"}
                  {...(href ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="text-fg hover:text-mint mt-10 inline-flex items-center gap-2 font-semibold underline underline-offset-4 transition-colors"
                >
                  {p.cta}
                  <IconArrowRight size={18} aria-hidden="true" />
                  {href && <span className="sr-only">(opens WhatsApp)</span>}
                </a>
              </Reveal>

              <Reveal
                delay={0.1}
                className={`min-w-0 lg:sticky lg:top-28 ${i % 2 ? "lg:order-1" : ""}`}
              >
                {p.id === "leads" ? (
                  <LeadDemo demo={products.leadDemo} note={products.demoNote} />
                ) : p.id === "receipts" ? (
                  <ReceiptDemo demo={products.receiptDemo} note={products.demoNote} />
                ) : (
                  <TrackDemo demo={products.trackDemo} note={products.demoNote} />
                )}
              </Reveal>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
