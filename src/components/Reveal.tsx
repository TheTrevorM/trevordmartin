"use client";

import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Stagger multiple Reveal siblings by passing increasing delays (ms). */
  delay?: number;
};

// How long to wait before showing the content regardless of scroll
// position. This is a safety net: if IntersectionObserver never fires for
// any reason, the section still appears instead of staying invisible.
const FALLBACK_MS = 1400;

/**
 * Fades + slides content in once it scrolls into view. The element is
 * visible by default (see .reveal-pending in globals.css) — this component
 * only ever hides it client-side as a progressive enhancement, so a JS or
 * hydration failure can never leave real content permanently invisible.
 */
export default function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  // Runs before the browser paints, so there's no flash of visible content
  // before it gets hidden for the intro animation.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    el.classList.add("reveal-pending");
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const reveal = () => el.classList.remove("reveal-pending");

    const fallback = window.setTimeout(reveal, FALLBACK_MS + delay);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          reveal();
          window.clearTimeout(fallback);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -10% 0px" }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, [delay]);

  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}
