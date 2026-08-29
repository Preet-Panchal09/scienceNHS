"use client";

import { useEffect } from "react";

export function GalleryScrollLock() {
  useEffect(() => {
    const handleWheel = (event: WheelEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const gallery = target.closest(".infinite-gallery__stage");
      if (!gallery) return;

      // The gallery consumes wheel input to move its carousel. Prevent the
      // browser from also applying that wheel delta to the page.
      event.preventDefault();
    };

    document.addEventListener("wheel", handleWheel, {
      capture: true,
      passive: false,
    });

    return () => {
      document.removeEventListener("wheel", handleWheel, true);
    };
  }, []);

  return null;
}
