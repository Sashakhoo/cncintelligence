import Link from "next/link";
import type { SiteContent } from "@/content/site";
import { brand } from "@/content/site";
import { check } from "@/content/assessment";
import { landingPages } from "@/content/landing";
import { servicePages } from "@/content/services";
import { Logo } from "@/components/ui/Logo";

type FooterProps = {
  footer: SiteContent["footer"];
  nav: SiteContent["nav"];
  a11y: SiteContent["a11y"];
};

export function Footer({ footer, nav, a11y }: FooterProps) {
  const year = new Date().getFullYear();
  const linkCls = "text-muted hover:text-fg inline-flex min-h-10 items-center transition-colors";
  return (
    <footer className="border-line bg-panel relative border-t">
      <div className="container-site grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
        <div>
          <Logo label={a11y.home} />
          <p className="text-muted mt-4 max-w-sm leading-relaxed">{footer.tagline}</p>
          <address className="text-muted mt-4 space-y-1 text-sm leading-relaxed not-italic">
            <a
              href={brand.googleProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-fg block underline underline-offset-4"
            >
              {footer.address}
            </a>
            <span className="block">{footer.hours}</span>
            <span className="block">{footer.serviceAreas}</span>
            <a
              href={brand.googleProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-fg inline-flex min-h-11 items-center underline underline-offset-4"
            >
              View us on Google
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </address>
        </div>
        <nav aria-label={footer.linksTitle}>
          <h2 className="label-mono text-muted mb-4">{footer.linksTitle}</h2>
          <ul>
            {nav.links.map((l) => (
              <li key={l.href}>
                <Link href={`/${l.href}`} className={linkCls}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/#faq" className={linkCls}>
                {footer.faq}
              </Link>
            </li>
            <li>
              <Link href="/guides" className={linkCls}>
                Guides
              </Link>
            </li>
          </ul>
        </nav>
        <nav aria-label={footer.servicesTitle}>
          <h2 className="label-mono text-muted mb-4">{footer.servicesTitle}</h2>
          <ul>
            {servicePages.map((p) => (
              <li key={p.slug}>
                <Link href={`/${p.slug}`} className={linkCls}>
                  {p.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/training" className={linkCls}>
                {footer.training}
              </Link>
            </li>
          </ul>
        </nav>
        <nav aria-label={footer.areasTitle}>
          <h2 className="label-mono text-muted mb-4">{footer.areasTitle}</h2>
          <ul>
            <li>
              <Link href={`/${check.slug}`} className={linkCls}>
                AI adoption check
              </Link>
            </li>
            {landingPages.map((p) => (
              <li key={p.slug}>
                <Link href={`/${p.slug}`} className={linkCls}>
                  {p.eyebrow === "Free AI audit" ? p.eyebrow : `AI consultant ${p.eyebrow}`}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="label-mono text-muted mb-4">{footer.companyTitle}</h2>
          <ul>
            <li>
              <Link href="/#contact" className={linkCls}>
                {nav.cta.label}
              </Link>
            </li>
            <li>
              <a href={`mailto:${brand.email}`} className={linkCls}>
                {brand.email}
              </a>
            </li>
            <li>
              <a href={brand.academy.url} target="_blank" rel="noopener" className={linkCls}>
                {footer.academy} · codencode.my
              </a>
            </li>
            <li>
              <Link href="/privacy" className={linkCls}>
                {footer.privacy}
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-line border-t">
        <p className="container-site text-muted py-6 text-sm">
          © {year} {footer.copyright}
          {footer.registration && <span className="block sm:inline"> · {footer.registration}</span>}
        </p>
      </div>
    </footer>
  );
}
