import { IconArrowRight } from "@tabler/icons-react";
import type { CSSProperties } from "react";
import type { SiteContent } from "@/content/site";
import { LinkButton } from "@/components/ui/Button";
import { RetroComputer } from "./RetroComputer";
import { TerminalAgent } from "./TerminalAgent";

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

function Fact({
  fact,
  align,
}: {
  fact: SiteContent["hero"]["facts"][number];
  align: "start" | "end";
}) {
  return (
    <div className={align === "end" ? "text-right" : ""}>
      <p className="label-mono text-fg">( {fact.value} )</p>
      <p className="text-muted mt-1 text-sm">{fact.label}</p>
    </div>
  );
}

export function Hero({ hero }: { hero: SiteContent["hero"] }) {
  const [a, b, c, d] = hero.facts;
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="container-site flex flex-col pt-10 pb-20 md:pt-14 md:pb-28">
        {/* Framed "exhibit": the diagram with offer facts in the corners */}
        <div className="rise-in order-2 mt-16 md:mt-20" style={delay("0.1s")}>
          <div className="border-line relative rounded-[var(--radius-card)] border bg-[radial-gradient(ellipse_55%_60%_at_50%_45%,#dbe4ee_0%,transparent_70%)] px-4 pt-6 pb-8 sm:px-6 lg:px-8 lg:pt-10 lg:pb-10">
            <div className="grid grid-cols-2 gap-6 lg:grid-cols-[1fr_minmax(0,50rem)_1fr] lg:gap-10">
              <div className="flex flex-col justify-between gap-6 lg:row-span-2 lg:py-2">
                {a && <Fact fact={a} align="start" />}
                {c && <Fact fact={c} align="start" />}
              </div>
              <div className="col-span-2 row-start-2 lg:col-span-1 lg:col-start-2 lg:row-span-2 lg:row-start-1">
                <RetroComputer>
                  <TerminalAgent
                    t={hero.terminal}
                    label={hero.diagram.ariaLabel}
                    caption={hero.diagram.caption}
                  />
                </RetroComputer>
              </div>
              <div className="col-start-2 row-start-1 flex flex-col justify-between gap-6 lg:col-start-3 lg:row-span-2 lg:py-2">
                {b && <Fact fact={b} align="end" />}
                {d && <Fact fact={d} align="end" />}
              </div>
            </div>
            <p className="label-mono text-muted bg-bg absolute -bottom-2 left-1/2 max-w-[85%] -translate-x-1/2 truncate px-3">
              {hero.caption}
            </p>
          </div>
        </div>

        <div className="order-1 mx-auto max-w-4xl text-center">
          <a
            href="#free-audit"
            className="rise-in group mx-auto flex w-fit items-center gap-3 rounded-[var(--radius-control)] border border-[#d9a441] bg-[#fff6e0] px-4 py-2"
          >
            <span className="label-mono text-amber font-bold">{hero.offer}</span>
            <span className="text-fg hidden text-sm sm:inline">{hero.offerNote}</span>
            <IconArrowRight
              size={16}
              aria-hidden="true"
              className="text-amber transition-transform duration-200 group-hover:translate-x-1"
            />
          </a>
          <h1
            id="hero-title"
            className="mt-7 text-[clamp(2.75rem,1.4rem+5.6vw,5.75rem)] leading-[0.98] tracking-[-0.03em]"
          >
            <Title text={hero.title} highlight={hero.titleHighlight} />
          </h1>
          <p className="text-muted mx-auto mt-7 max-w-2xl text-lg leading-relaxed">{hero.lead}</p>
          <div
            className="rise-in mt-9 flex flex-col justify-center gap-3 sm:flex-row"
            style={delay("0.25s")}
          >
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
      </div>
    </section>
  );
}
