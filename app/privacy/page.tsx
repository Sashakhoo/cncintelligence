import type { Metadata } from "next";
import { IconArrowLeft } from "@tabler/icons-react";
import { getContent } from "@/content/site";
import { LinkButton } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Section";
import { Footer } from "@/components/sections/Footer";
import { Nav } from "@/components/sections/Nav";

const t = getContent();

export const metadata: Metadata = {
  title: t.privacy.title,
  description:
    "How CNC Intelligence handles personal data submitted through this website (PDPA 2010).",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  const homeNav = {
    ...t.nav,
    links: t.nav.links.map((l) => ({ ...l, href: `/${l.href}` })),
    cta: { ...t.nav.cta, href: `/${t.nav.cta.href}` },
  };
  return (
    <>
      <Nav nav={homeNav} a11y={t.a11y} />
      <main id="main" className="container-site max-w-3xl py-16 md:py-24">
        <Eyebrow>PDPA 2010</Eyebrow>
        <h1 className="text-4xl font-semibold md:text-5xl">{t.privacy.title}</h1>
        <p className="text-muted mt-3 font-mono text-sm">{t.privacy.updated}</p>
        <div className="mt-12 space-y-10">
          {t.privacy.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="text-2xl font-semibold">{s.heading}</h2>
              {s.body.map((p) => (
                <p key={p} className="text-muted mt-3 text-[17px] leading-relaxed">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>
        <LinkButton href="/" variant="secondary" size="lg" className="mt-14">
          <IconArrowLeft size={18} aria-hidden="true" />
          {t.privacy.back}
        </LinkButton>
      </main>
      <Footer footer={t.footer} nav={t.nav} a11y={t.a11y} />
    </>
  );
}
