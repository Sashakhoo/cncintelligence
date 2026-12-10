import { IconArrowRight } from "@tabler/icons-react";
import type { CSSProperties } from "react";
import type { SiteContent } from "@/content/site";
import { LinkButton } from "@/components/ui/Button";
import { HeroDiagram } from "./HeroDiagram";

const delay = (d: string) => ({ "--d": d }) as CSSProperties;

function Title({ text, highlight }: { text: string; highlight: string }) {
  const i = highlight ? text.indexOf(highlight) : -1;
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <span className="text-mint">{highlight}</span>
      {text.slice(i + highlight.length)}
    </>
  );
}

export function Hero({ hero }: { hero: SiteContent["hero"] }) {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="container-site relative grid items-center gap-12 pt-14 pb-20 md:pt-20 md:pb-28 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        <div>
          <p className="rise-in text-muted text-[15px]">{hero.tag}</p>
          <a
            href="#free-audit"
            className="rise-in group mt-6 flex w-fit items-center gap-3 rounded-xl border-2 border-[#ffc857] px-4 py-2.5"
          >
            <span className="font-display text-amber text-2xl font-bold tracking-tight sm:text-3xl">
              {hero.offer}
            </span>
            <span className="text-fg hidden text-sm font-medium sm:inline">{hero.offerNote}</span>
            <IconArrowRight
              size={20}
              aria-hidden="true"
              className="text-amber transition-transform duration-200 group-hover:translate-x-1"
            />
          </a>
          <h1
            id="hero-title"
            className="slide-in mt-6 text-[2.5rem] leading-[1.05] font-semibold sm:text-5xl lg:text-[3.6rem]"
          >
            <Title text={hero.title} highlight={hero.titleHighlight} />
          </h1>
          <p className="slide-in text-muted mt-6 max-w-xl text-lg leading-relaxed">{hero.lead}</p>
          <div className="rise-in mt-9 flex flex-col gap-3 sm:flex-row" style={delay("0.25s")}>
            <LinkButton href={hero.primaryCta.href} size="lg">
              {hero.primaryCta.label}
              <IconArrowRight
                size={18}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </LinkButton>
            <LinkButton href={hero.secondaryCta.href} variant="secondary" size="lg">
              {hero.secondaryCta.label}
            </LinkButton>
          </div>
        </div>
        <div className="rise-in" style={delay("0.15s")}>
          <HeroDiagram d={hero.diagram} />
        </div>
      </div>
    </section>
  );
}
