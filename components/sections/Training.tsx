import { IconArrowUpRight } from "@tabler/icons-react";
import type { SiteContent } from "@/content/site";
import { LinkButton } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow, Section } from "@/components/ui/Section";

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
          <p className="mt-6 text-[15px]">
            <span className="text-muted">Languages: </span>
            {training.languages.join(" · ")}
          </p>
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
          <h3 className="text-muted mb-2 text-sm font-semibold">{training.programmesTitle}</h3>
          <ul>
            {training.programmes.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.06} className="border-line border-t py-5">
                <h4 className="text-lg font-semibold">{p.title}</h4>
                <p className="text-muted mt-1 leading-relaxed">{p.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
