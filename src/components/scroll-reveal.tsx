"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    let sections: HTMLElement[] = [];
    let observer: IntersectionObserver | null = null;
    let firstFrame = 0;
    let secondFrame = 0;
    let cancelled = false;
    const animations = new Set<Animation>();

    const revealElement = (element: HTMLElement) => {
      const delay = Number.parseFloat(
        window.getComputedStyle(element).getPropertyValue("--scroll-reveal-delay")
      );
      const animation = element.animate(
        [{ opacity: 0 }, { opacity: 1 }],
        {
          duration: 480,
          easing: "cubic-bezier(0.16, 1, 0.3, 1)",
          delay: Number.isFinite(delay) ? delay : 0,
          fill: "forwards",
        }
      );
      animations.add(animation);
    };

    const initialize = () => {
      if (cancelled || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      sections = Array.from(
        document.querySelectorAll<HTMLElement>("main .section-reveal")
      );
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;

            const element = entry.target as HTMLElement;
            revealElement(element);
            observer?.unobserve(element);
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
      );

      root.classList.add("scroll-reveal-ready");

      for (const element of sections) {
        if (element.getBoundingClientRect().top <= window.innerHeight) {
          revealElement(element);
        } else {
          observer.observe(element);
        }
      }
    };

    const scheduleInitialization = () => {
      firstFrame = window.requestAnimationFrame(() => {
        secondFrame = window.requestAnimationFrame(initialize);
      });
    };

    if (document.readyState === "complete") {
      scheduleInitialization();
    } else {
      window.addEventListener("load", scheduleInitialization, { once: true });
    }

    return () => {
      cancelled = true;
      window.removeEventListener("load", scheduleInitialization);
      window.cancelAnimationFrame(firstFrame);
      window.cancelAnimationFrame(secondFrame);
      observer?.disconnect();
      root.classList.remove("scroll-reveal-ready");
      animations.forEach((animation) => animation.cancel());
    };
  }, [pathname]);

  return null;
}
