"use client";

import { useLayoutEffect } from "react";

const revealSelector = [
  "main section",
  "main article",
  "main h1",
  "main h2",
  "main h3",
  "main p",
  "main blockquote",
  "main figure",
  "main form",
  "main ul",
  "main ol",
  "main table",
  'main [role="region"]',
  "footer > div > *",
].join(",");

export function ScrollReveal() {
  useLayoutEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    const root = document.documentElement;
    const prepared = new Set<HTMLElement>();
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

    const prepare = (scope: ParentNode) => {
      const candidates = [
        ...(scope instanceof HTMLElement && scope.matches(revealSelector) ? [scope] : []),
        ...scope.querySelectorAll<HTMLElement>(revealSelector),
      ];

      for (const element of candidates) {
        if (prepared.has(element)) continue;

        const siblings = element.parentElement
          ? Array.from(element.parentElement.children)
          : [];
        const siblingIndex = siblings.indexOf(element);
        const delay = Math.min(Math.max(siblingIndex, 0), 3) * 55;

        element.dataset.scrollReveal = "";
        element.style.setProperty("--scroll-reveal-delay", `${delay}ms`);
        prepared.add(element);
        observer.observe(element);
      }
    };

    prepare(document.body);
    root.classList.add("scroll-reveal-ready");

    const mutationObserver = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
          if (node instanceof HTMLElement) prepare(node);
        }
      }
    });

    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutationObserver.disconnect();
      observer.disconnect();
      root.classList.remove("scroll-reveal-ready");

      for (const element of prepared) {
        delete element.dataset.scrollReveal;
        delete element.dataset.scrollRevealVisible;
        element.style.removeProperty("--scroll-reveal-delay");
      }
    };
  }, []);

  return null;
}
