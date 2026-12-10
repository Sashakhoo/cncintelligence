import { IconArrowUpRight, IconLanguage } from "@tabler/icons-react";
import type { SiteContent } from "@/content/site";
import { getIcon } from "@/lib/icons";
import { accentStyle } from "@/lib/accents";
import { LinkButton } from "@/components/ui/Button";
import { IconTile } from "@/components/ui/IconTile";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow, Section } from "@/components/ui/Section";
import { SpotlightGroup } from "@/components/ui/SpotlightGroup";

export function Training({ training }: { training: SiteContent["training"] }) {
  return (
    <Section id="training" tone="panel">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <Reveal>
          <Eyebrow>{training.eyebrow}</Eyebrow>
          <h2
            id="training-title"
            className="text-3xl font-semibold md:text-[2.5rem] md:leading-[1.1]"
          >
            {training.title}
          </h2>
          {training.body.map((para) => (
            <p key={para} className="text-muted mt-4 text-lg leading-relaxed">
              {para}
            </p>
          ))}
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Training languages">
            {training.languages.map((lang, i) => (
              <li
                key={lang}
                style={accentStyle((["mint", "coral", "amber"] as const)[i % 3] ?? "mint")}
                className="border-line bg-bg inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm"
              >
                <IconLanguage size={16} className="accent-text" aria-hidden="true" />
                {lang}
              </li>
            ))}
          </ul>
          <LinkButton
            href={training.cta.href}
            external
            variant="secondary"
            size="lg"
            className="mt-8"
          >
            {training.cta.label}
            <IconArrowUpRight size={18} aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </LinkButton>
        </Reveal>

        <div>
          <Photo
            photo={training.photo}
            className="mb-6 aspect-[16/9]"
            sizes="(min-width: 1024px) 600px, 100vw"
          />
          <h3 className="text-muted mb-4 font-mono text-xs tracking-[0.14em] uppercase">
            {training.programmesTitle}
          </h3>
          <SpotlightGroup className="space-y-4">
            {training.programmes.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.08}>
                <article
                  style={accentStyle((["lime", "sky", "amber"] as const)[i % 3] ?? "mint")}
                  className="spotlight accent-edge border-line bg-bg relative flex gap-4 rounded-[var(--radius-card)] border p-5"
                >
                  <IconTile icon={getIcon(p.icon)} />
                  <div>
                    <h4 className="text-lg font-semibold">{p.title}</h4>
                    <p className="text-muted mt-1 leading-relaxed">{p.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </SpotlightGroup>
        </div>
      </div>
    </Section>
  );
}
