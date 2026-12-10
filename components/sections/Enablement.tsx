import Link from "next/link";
import { IconArrowUpRight, IconCircleCheck } from "@tabler/icons-react";
import type { SiteContent } from "@/content/site";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow, Section } from "@/components/ui/Section";

/** Compact adoption & training block. The full programme list lives on /training. */
export function Enablement({ enablement }: { enablement: SiteContent["enablement"] }) {
  return (
    <Section id="training" tone="panel">
      <Reveal className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <div>
          <Eyebrow align="start">{enablement.eyebrow}</Eyebrow>
          <h2 id="training-title" className="heading-section">
            {enablement.title}
          </h2>
          <p className="text-muted mt-5 text-lg leading-relaxed">{enablement.body}</p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <LinkButton href={enablement.cta.href} external variant="secondary" size="lg">
              {enablement.cta.label}
              <IconArrowUpRight size={18} aria-hidden="true" />
              <span className="sr-only">(opens codencode.my in a new tab)</span>
            </LinkButton>
            <Link
              href={enablement.more.href}
              className="text-fg hover:text-mint inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4"
            >
              {enablement.more.label}
            </Link>
          </div>
        </div>
        <ul className="border-line border-t">
          {enablement.points.map((pt) => (
            <li key={pt} className="border-line flex items-center gap-3 border-b py-4">
              <IconCircleCheck size={20} aria-hidden="true" className="text-mint shrink-0" />
              {pt}
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
