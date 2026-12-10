import type { Metadata } from "next";
import { IconArrowLeft } from "@tabler/icons-react";
import { getContent } from "@/content/site";
import { LinkButton } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";

const t = getContent();

export const metadata: Metadata = { title: t.notFound.title, robots: { index: false } };

export default function NotFound() {
  return (
    <main
      id="main"
      className="bg-grid relative flex min-h-dvh items-center justify-center px-5 py-16"
    >
      <div className="theme-dark border-line bg-panel shadow-deep w-full max-w-lg overflow-hidden rounded-[var(--radius-card)] border">
        <div className="border-line bg-panel-2 flex items-center gap-3 border-b px-4 py-3">
          <span aria-hidden="true" className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-[#ff5f57]/80" />
            <span className="size-2.5 rounded-full bg-[#febc2e]/80" />
            <span className="size-2.5 rounded-full bg-[#28c840]/80" />
          </span>
          <p className="text-muted font-mono text-xs">route.resolve — exited with code 404</p>
        </div>
        <div className="p-7 sm:p-9">
          <Logo label={t.a11y.home} />
          <p className="text-mint mt-8 font-mono text-6xl font-bold">{t.notFound.code}</p>
          <h1 className="mt-3 text-2xl font-semibold">{t.notFound.title}</h1>
          <p className="text-muted mt-2">{t.notFound.text}</p>
          <LinkButton href="/" size="lg" className="mt-8">
            <IconArrowLeft size={18} aria-hidden="true" />
            {t.notFound.cta}
          </LinkButton>
        </div>
      </div>
    </main>
  );
}
