import Link from "next/link";
import { brand } from "@/content/site";
import { cn } from "./cn";

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "bg-mint text-on-mint inline-flex size-9 shrink-0 items-center justify-center rounded-[10px] font-mono text-[13px] font-bold tracking-tight",
        className,
      )}
    >
      {"</>"}
    </span>
  );
}

export function Logo({ label, className }: { label: string; className?: string }) {
  return (
    <Link
      href="/"
      aria-label={label}
      className={cn("inline-flex min-h-11 items-center gap-2.5 rounded-md", className)}
    >
      <LogoMark />
      <span className="font-display text-[17px] font-semibold tracking-tight whitespace-nowrap">
        {brand.short} <span className="text-mint">{brand.accent}</span>
      </span>
    </Link>
  );
}
