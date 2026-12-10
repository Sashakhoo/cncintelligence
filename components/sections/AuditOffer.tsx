import Link from "next/link";
import { IconBrandWhatsapp, IconCircleCheck } from "@tabler/icons-react";
import type { SiteContent } from "@/content/site";
import { brand } from "@/content/site";
import { accentStyle } from "@/lib/accents";
import { whatsappLink } from "@/lib/site";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Section";

/** Big "FREE AI AUDIT" offer band. Loud through size and one colour, not effects. */
export function AuditOffer({ audit }: { audit: SiteContent["audit"] }) {
  const href =
    whatsappLink(audit.message) ??
    `mailto:${brand.email}?subject=${encodeURIComponent("Free AI audit")}&body=${encodeURIComponent(audit.message)}`;
  const hasWhatsapp = href.startsWith("https://wa.me");
  const label = "label-mono text-muted";

  return (
    <section
      id="free-audit"
      aria-labelledby="free-audit-title"
      style={accentStyle("amber")}
      className="border-line bg-bg relative scroll-mt-20 border-y py-20 md:py-28"
    >
      <div className="container-site">
        <Reveal>
          <div className="bg-panel/80 rounded-[var(--radius-card)] border border-[#d9a441] p-6 shadow-[0_24px_60px_-40px_#17212b55] sm:p-10 lg:p-14">
            <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
              <div>
                <Eyebrow align="start">{audit.eyebrow}</Eyebrow>
                <h2
                  id="free-audit-title"
                  className="text-[4rem] leading-[0.9] tracking-[-0.035em] sm:text-[6rem] lg:text-[7.5rem]"
                >
                  <span className="text-amber block">Free</span>
                  <span className="block">AI audit</span>
                </h2>
                <p className="text-muted mt-6 max-w-lg text-lg leading-relaxed sm:text-xl">
                  {audit.subtitle}
                </p>

                <div className="border-line mt-8 flex items-end gap-5 border-t pt-6">
                  <p className="font-display text-fg text-[5rem] leading-[0.8] tracking-[-0.04em]">
                    {audit.badge.replace(/^RM\s*/, "")}
                    <span className="text-muted ml-1 text-2xl">RM</span>
                  </p>
                  <p className="text-muted pb-1 font-medium">{audit.badgeNote}</p>
                </div>

                <LinkButton
                  href={href}
                  external
                  size="lg"
                  className="mt-9 min-h-14 w-full px-7 text-base sm:w-auto sm:text-lg"
                >
                  {hasWhatsapp && <IconBrandWhatsapp size={22} aria-hidden="true" />}
                  {audit.cta}
                  <span className="sr-only">(opens {hasWhatsapp ? "WhatsApp" : "email"})</span>
                </LinkButton>
                <p className="text-muted mt-3 text-sm">{audit.fineprint}</p>
                <p className="mt-6 text-[15px]">
                  <span className="text-muted">{audit.selfCheck.text} </span>
                  <Link
                    href={audit.selfCheck.href}
                    className="hover:text-mint font-medium underline underline-offset-4"
                  >
                    {audit.selfCheck.label}
                  </Link>
                </p>
              </div>

              <div>
                <h3 className={label}>{audit.includesTitle}</h3>
                <ul className="mt-2">
                  {audit.includes.map((item) => (
                    <li key={item.title} className="border-line flex gap-3 border-b py-4">
                      <IconCircleCheck
                        size={22}
                        aria-hidden="true"
                        className="text-amber mt-0.5 shrink-0"
                      />
                      <div>
                        <p className="font-semibold">{item.title}</p>
                        <p className="text-muted mt-1 text-sm leading-relaxed">{item.text}</p>
                      </div>
                    </li>
                  ))}
                </ul>

                <h3 className={`${label} mt-8`}>{audit.stepsTitle}</h3>
                <ol className="mt-4 grid gap-2.5">
                  {audit.steps.map((step, i) => (
                    <li key={step} className="flex items-center gap-3">
                      <span className="border-line label-mono inline-flex size-7 shrink-0 items-center justify-center rounded-[3px] border">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
