import Link from "next/link";
import { brand } from "@/content/site";
import { cn } from "./cn";

export function LogoMark({ className }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/brand/logo-mark-96.png"
      alt=""
      aria-hidden="true"
      width={40}
      height={40}
      decoding="async"
      className={cn("size-10 shrink-0 object-contain", className)}
    />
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
