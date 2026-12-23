import Link from "next/link";
import { IconArrowRight, IconCircleCheck } from "@tabler/icons-react";
import type { SiteContent } from "@/content/site";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow, Section } from "@/components/ui/Section";

/** Home band that leads with manufacturing, the sector most of our client work is in. */
export function ManufacturingFocus({ focus }: { focus: SiteContent["manufacturing"] }) {
  return (
    <Section id="manufacturing" tone="navy">
      <Reveal className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <div>
          <Eyebrow align="start">{focus.eyebrow}</Eyebrow>
          <h2 id="manufacturing-title" className="heading-section">
            {focus.title}
          </h2>
          <p className="text-muted mt-5 text-lg leading-relaxed">{focus.body}</p>
          <p className="text-fg mt-4 leading-relaxed">{focus.proof}</p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <LinkButton href={focus.cta.href} size="lg">
              {focus.cta.label}
              <IconArrowRight size={18} aria-hidden="true" />
            </LinkButton>
            <Link
              href={focus.more.href}
              className="text-fg hover:text-mint inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4"
            >
              {focus.more.label}
            </Link>
          </div>
        </div>
        <ul className="border-line border-t">
          {focus.points.map((pt) => (
            <li key={pt.title} className="border-line flex gap-3 border-b py-4">
              <IconCircleCheck size={20} aria-hidden="true" className="text-mint mt-1 shrink-0" />
              <span>
                <span className="font-semibold">{pt.title}</span>
                <span className="text-muted block text-[15px] leading-relaxed">{pt.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
