"use client";

import { IconMenu2, IconX } from "@tabler/icons-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { SiteContent } from "@/content/site";
import { LinkButton } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/components/ui/cn";

type NavProps = { nav: SiteContent["nav"]; a11y: SiteContent["a11y"] };

export function Nav({ nav, a11y }: NavProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const [indicator, setIndicator] = useState<{ x: number; w: number } | null>(null);

  // Scroll progress bar: written straight to the element's transform, once per frame.
  const barRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Scrollspy: highlight the section currently in the middle of the viewport
  useEffect(() => {
    const ids = nav.links.map((l) => l.href.split("#")[1]).filter((id): id is string => !!id);
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const onTop = () => window.scrollY < 200 && setActive(null);
    window.addEventListener("scroll", onTop, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, [nav.links]);

  // Move the sliding underline to the active link
  useLayoutEffect(() => {
    const measure = () => {
      const a = active
        ? listRef.current?.querySelector<HTMLElement>(`a[href$="#${active}"]`)
        : null;
      setIndicator(a ? { x: a.offsetLeft + 12, w: a.offsetWidth - 24 } : null);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [active]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const mq = window.matchMedia("(min-width: 768px)");
    const onMq = () => mq.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b backdrop-blur-md transition-colors duration-200",
        scrolled || open ? "border-line bg-bg/80" : "bg-bg/40 border-transparent",
      )}
    >
      <div className="container-site flex h-16 items-center justify-between gap-4">
        <Logo label={a11y.home} />

        <nav aria-label={a11y.mainNav} className="hidden lg:block">
          <ul ref={listRef} className="relative flex items-center gap-1">
            {nav.links.map((link) => {
              const isActive = !!active && link.href.endsWith(`#${active}`);
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "hover:text-fg inline-flex min-h-11 items-center rounded-md px-3 text-sm transition-colors",
                      isActive ? "text-fg" : "text-muted",
                    )}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
            <li
              aria-hidden="true"
              className="bg-mint pointer-events-none absolute bottom-1 left-0 h-0.5 rounded-full transition-[transform,width,opacity] duration-300 ease-out motion-reduce:transition-none"
              style={{
                width: indicator?.w ?? 0,
                transform: `translateX(${indicator?.x ?? 0}px)`,
                opacity: indicator ? 1 : 0,
              }}
            />
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <LinkButton href={nav.cta.href}>{nav.cta.label}</LinkButton>
          </div>
          <button
            ref={toggleRef}
            type="button"
            className="border-line bg-panel text-fg inline-flex size-11 items-center justify-center rounded-[var(--radius-control)] border lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? a11y.closeMenu : a11y.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <IconX size={22} aria-hidden="true" />
            ) : (
              <IconMenu2 size={22} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div
        ref={barRef}
        aria-hidden="true"
        className="bg-mint absolute right-0 bottom-[-1px] left-0 h-px origin-left scale-x-0 opacity-60"
      />

      <div
        id="mobile-nav"
        hidden={!open}
        className="drawer-in border-line bg-bg/95 h-[calc(100dvh-4rem)] overflow-y-auto border-t backdrop-blur-md lg:hidden"
      >
        <nav aria-label={a11y.mainNav} className="container-site py-6">
          <ul className="flex flex-col">
            {nav.links.map((link) => (
              <li key={link.href} className="border-line border-b">
                <a
                  href={link.href}
                  onClick={close}
                  className="font-display flex min-h-14 items-center text-3xl"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <LinkButton href={nav.cta.href} size="lg" className="mt-8 w-full" onClick={close}>
            {nav.cta.label}
          </LinkButton>
        </nav>
      </div>
    </header>
  );
}
