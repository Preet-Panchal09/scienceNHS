"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const REVEAL_SELECTOR = "main .section-reveal";
const REVEALED_CLASS = "is-revealed";

export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    let observer: IntersectionObserver | null = null;
    let mutationObserver: MutationObserver | null = null;
    let firstFrame = 0;
    let secondFrame = 0;
    let cancelled = false;
    const observed = new WeakSet<Element>();
    const animations = new Set<Animation>();

    const prefersReducedMotion = () =>
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const revealElement = (element: HTMLElement) => {
      if (element.classList.contains(REVEALED_CLASS)) return;

      element.classList.add(REVEALED_CLASS);
      observer?.unobserve(element);

      if (prefersReducedMotion()) return;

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

    const trackElement = (element: HTMLElement) => {
      if (observed.has(element) || element.classList.contains(REVEALED_CLASS)) {
        return;
      }

      observed.add(element);

      if (element.getBoundingClientRect().top <= window.innerHeight) {
        revealElement(element);
        return;
      }

      observer?.observe(element);
    };

    const scan = () => {
      if (cancelled) return;

      const sections = document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR);
      for (const element of sections) {
        trackElement(element);
      }
    };

    const initialize = () => {
      if (cancelled) return;

      if (prefersReducedMotion()) {
        root.classList.remove("scroll-reveal-ready");
        document
          .querySelectorAll<HTMLElement>(REVEAL_SELECTOR)
          .forEach((element) => element.classList.add(REVEALED_CLASS));
        return;
      }

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            revealElement(entry.target as HTMLElement);
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
      );

      root.classList.add("scroll-reveal-ready");
      scan();

      mutationObserver = new MutationObserver(() => {
        scan();
      });
      mutationObserver.observe(document.body, {
        childList: true,
        subtree: true,
      });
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
      mutationObserver?.disconnect();
      root.classList.remove("scroll-reveal-ready");
      animations.forEach((animation) => animation.cancel());
      document
        .querySelectorAll<HTMLElement>(`.${REVEALED_CLASS}`)
        .forEach((element) => element.classList.remove(REVEALED_CLASS));
    };
  }, [pathname]);

  return null;
}
