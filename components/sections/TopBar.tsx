import { IconArrowRight } from "@tabler/icons-react";
import Link from "next/link";
import type { SiteContent } from "@/content/site";

/** Slim announcement bar above the nav promoting the free AI audit. */
export function TopBar({ bar }: { bar: SiteContent["topBar"] }) {
  return (
    <Link
      href={bar.href}
      className="group text-on-mint relative z-[51] block [animation:topbar-pan_8s_linear_infinite] bg-[linear-gradient(90deg,#00dcb4,#a8e06a,#ffc857,#00dcb4)] bg-[length:200%_100%] motion-reduce:[animation:none]"
    >
      <span className="container-site flex min-h-11 items-center justify-center gap-2.5 py-1.5 text-center text-sm font-medium">
        <span className="bg-on-mint text-mint rounded-md px-2 py-0.5 font-mono text-xs font-bold tracking-wider">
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
