/* =============================================================
   DEAN T. HALL — APPALACHIAN NOIR
   useScrollReveal.ts — Intersection Observer hook for scroll animations
   ============================================================= */

import { useEffect, useRef } from "react";

export function useScrollReveal(threshold = 0.15) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold }
    );

    // Observe all .reveal elements within the ref
    const reveals = el.querySelectorAll(".reveal");
    reveals.forEach((r) => observer.observe(r));

    // Also observe the element itself if it has .reveal
    if (el.classList.contains("reveal")) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [threshold]);

  return ref;
}
