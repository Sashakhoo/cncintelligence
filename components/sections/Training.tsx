import { IconArrowUpRight } from "@tabler/icons-react";
import type { SiteContent } from "@/content/site";
import { LinkButton } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow, Section } from "@/components/ui/Section";

export function Training({
  training,
  asPage = false,
}: {
  training: SiteContent["training"];
  asPage?: boolean;
}) {
  const Heading = asPage ? "h1" : "h2";
  const H2 = asPage ? "h2" : "h3";
  const H3 = asPage ? "h3" : "h4";
  return (
    <Section id="training" tone={asPage ? "bg" : "panel"}>
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <Reveal>
          {!asPage && <Eyebrow align="start">{training.eyebrow}</Eyebrow>}
          <Heading id="training-title" className="heading-section">
            {training.title}
          </Heading>
          {training.body.map((para) => (
            <p key={para} className="text-muted mt-4 text-lg leading-relaxed">
              {para}
            </p>
          ))}
          <p className="mt-6 text-[15px]">
            <span className="text-muted">Languages: </span>
            {training.languages.join(" · ")}
          </p>
          <dl className="border-line mt-8 grid grid-cols-3 border-t">
            {training.facts.map((f) => (
              <div
                key={f.label}
                className="border-line flex flex-col-reverse border-r pt-5 pr-4 last:border-r-0 [&+&]:pl-4"
              >
                <dt className="text-muted mt-2 text-sm">{f.label}</dt>
                <dd className="font-display text-mint text-5xl leading-none">{f.value}</dd>
              </div>
            ))}
          </dl>
          <LinkButton
            href={training.cta.href}
            external
            variant="secondary"
            size="lg"
            className="mt-10"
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
          <Reveal className="border-line bg-bg rounded-[var(--radius-card)] border p-6 md:p-8">
            <H2 className="text-xl font-semibold">{training.hrd.title}</H2>
            <ol className="mt-6 grid gap-6 sm:grid-cols-3">
              {training.hrd.steps.map((s, i) => (
                <li key={s.title}>
                  <p className="label-mono text-mint">Step {i + 1}</p>
                  <p className="mt-2 font-semibold">{s.title}</p>
                  <p className="text-muted mt-1 text-[15px] leading-relaxed">{s.text}</p>
                </li>
              ))}
            </ol>
            <p className="text-muted border-line mt-6 border-t pt-4 text-sm">{training.hrd.note}</p>
          </Reveal>
        </div>
      </div>

      <div className="mt-20">
        <H2 className="heading-section text-3xl md:text-4xl">{training.programmesTitle}</H2>
        <ul className="border-line mt-8 border-b">
          {training.programmes.map((p, i) => (
            <Reveal
              as="li"
              key={p.code}
              delay={i * 0.04}
              className="border-line grid gap-x-6 gap-y-1 border-t py-5 md:grid-cols-[6rem_1.3fr_7.5rem_1.7fr] md:items-baseline"
            >
              <span className="label-mono text-mint">{p.code}</span>
              <H3 className="text-lg font-semibold">{p.title}</H3>
              <span className="text-muted font-mono text-sm">{p.length}</span>
              <p className="text-muted leading-relaxed">
                <span className="sr-only">{training.leavesWith}: </span>
                <span aria-hidden="true" className="text-fg md:hidden">
                  {training.leavesWith}:{" "}
                </span>
                {p.deliverable}
              </p>
            </Reveal>
          ))}
        </ul>
        <p className="text-muted mt-6 max-w-2xl leading-relaxed">{training.formats}</p>
      </div>

      <div className="mt-20">
        <H2 className="heading-section text-3xl md:text-4xl">{training.trainersTitle}</H2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {training.trainers.map((t, i) => (
            <Reveal
              as="li"
              key={t.name}
              delay={i * 0.05}
              className="border-line bg-bg rounded-[var(--radius-card)] border p-5"
            >
              <span
                aria-hidden="true"
                className="border-line bg-panel text-mint flex size-12 items-center justify-center rounded-[var(--radius-control)] border font-mono font-bold"
              >
                {t.initials}
              </span>
              <H3 className="mt-4 font-semibold">{t.name}</H3>
              <p className="text-mint mt-1 text-sm">{t.role}</p>
              <p className="text-muted mt-3 text-sm leading-relaxed">{t.note}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
