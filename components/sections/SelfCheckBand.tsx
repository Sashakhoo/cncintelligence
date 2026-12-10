import { IconArrowRight } from "@tabler/icons-react";
import Link from "next/link";
import { band, check } from "@/content/assessment";

/** Sky-blue invitation to the AI adoption check. */
export function SelfCheckBand() {
  return (
    <section aria-labelledby="self-check-title" className="sky-band py-24 md:py-32">
      <div className="container-site text-center">
        <h2
          id="self-check-title"
          className="mx-auto max-w-4xl text-[clamp(2.75rem,1.6rem+4.6vw,5.5rem)] leading-[0.98] tracking-[-0.03em]"
        >
          {band.title}
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/90">{band.text}</p>
        <Link
          href={`/${check.slug}`}
          className="group mt-9 inline-flex min-h-14 items-center gap-2 rounded-full bg-white px-7 text-base font-medium text-[#17212b] transition-colors hover:bg-[#f4ead9]"
        >
          {band.cta}
          <IconArrowRight
            size={18}
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-1"
          />
        </Link>
        <p className="label-mono mx-auto mt-5 text-white/80">{band.note}</p>
      </div>
    </section>
  );
}
