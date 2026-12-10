"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li";
  style?: CSSProperties;
};

/** One observer shared by every Reveal on the page. */
let observer: IntersectionObserver | null = null;
const callbacks = new WeakMap<Element, () => void>();
function observe(el: Element, onShow: () => void) {
  if (typeof IntersectionObserver === "undefined") return onShow();
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        callbacks.get(e.target)?.();
        callbacks.delete(e.target);
        observer?.unobserve(e.target);
      }
    },
    { rootMargin: "0px 0px -10% 0px" },
  );
  callbacks.set(el, onShow);
  observer.observe(el);
}

/**
 * Subtle fade-up on scroll, in CSS (see .reveal in globals.css). Reduced motion
 * keeps the fade and drops the movement. Without JavaScript the content stays visible.
 */
export function Reveal({ children, className, delay = 0, as = "div", style }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    observe(el, () => setShown(true));
    return () => {
      callbacks.delete(el);
      observer?.unobserve(el);
    };
  }, []);

  const Comp = as;
  return (
    <Comp
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      className={`reveal ${className ?? ""}`}
      data-shown={shown}
      style={{ ...style, transitionDelay: delay ? `${delay}s` : undefined }}
    >
      {children}
    </Comp>
  );
}
