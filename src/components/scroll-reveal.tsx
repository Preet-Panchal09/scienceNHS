"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";

export function ScrollReveal() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    const root = document.documentElement;
    const sections = document.querySelectorAll<HTMLElement>("main .section-reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;

          const element = entry.target as HTMLElement;
          element.dataset.scrollRevealVisible = "";
          observer.unobserve(element);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    for (const element of sections) {
      element.dataset.scrollReveal = "";

      if (element.getBoundingClientRect().top <= window.innerHeight) {
        element.dataset.scrollRevealVisible = "";
      } else {
        observer.observe(element);
      }
    }

    root.classList.add("scroll-reveal-ready");

    return () => {
      observer.disconnect();
      root.classList.remove("scroll-reveal-ready");

      for (const element of sections) {
        delete element.dataset.scrollReveal;
        delete element.dataset.scrollRevealVisible;
      }
    };
  }, [pathname]);

  return null;
}
