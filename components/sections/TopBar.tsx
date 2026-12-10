import { IconArrowRight } from "@tabler/icons-react";
import Link from "next/link";
import type { SiteContent } from "@/content/site";

/** Slim announcement bar above the nav promoting the free AI audit. */
export function TopBar({ bar }: { bar: SiteContent["topBar"] }) {
  return (
    <Link href={bar.href} className="group relative z-[51] block bg-[#ffc857] text-[#1f1600]">
      <span className="container-site flex min-h-11 items-center justify-center gap-2.5 py-1.5 text-center text-sm font-medium">
        <span className="rounded bg-[#1f1600] px-1.5 py-0.5 text-xs font-bold text-[#ffc857]">
          {bar.badge}
        </span>
        <span className="hidden sm:inline">{bar.text}</span>
        <span className="sm:hidden">AI audit · No obligation</span>
        <span className="inline-flex items-center gap-1 font-semibold whitespace-nowrap underline underline-offset-2">
          {bar.cta}
          <IconArrowRight
            size={16}
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </span>
      </span>
    </Link>
  );
}
