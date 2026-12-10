import { IconBrandWhatsapp } from "@tabler/icons-react";
import { getContent } from "@/content/site";
import { whatsappLink } from "@/lib/site";

/** Floating click-to-chat button, bottom-right on every page. Hidden if no number is set. */
export function FloatingWhatsApp() {
  const t = getContent().contact;
  const href = whatsappLink(t.whatsapp.defaultMessage);
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.floating.label}
      className="wa-float group fixed right-[max(1.25rem,env(safe-area-inset-right))] bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-40 inline-flex items-center print:hidden"
    >
      <span
        aria-hidden="true"
        className="text-fg border-line bg-panel pointer-events-none mr-3 hidden translate-x-2 rounded-full border px-3 py-1.5 text-sm whitespace-nowrap opacity-0 shadow-lg transition-[opacity,transform] duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 sm:block"
      >
        {t.floating.tooltip}
      </span>
      <span className="relative inline-flex size-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_10px_30px_-6px_#25d36699] transition-transform duration-200 group-hover:scale-105">
        <span
          aria-hidden="true"
          className="absolute inset-0 animate-ping rounded-full bg-[#25d366] opacity-30 [animation-duration:2.4s] motion-reduce:hidden"
        />
        <IconBrandWhatsapp size={30} stroke={1.8} aria-hidden="true" className="relative" />
      </span>
    </a>
  );
}
