"use client";

import { useEffect, useMemo, useRef } from "react";
import PhotoSwipeLightbox from "photoswipe/lightbox";
import "photoswipe/style.css";
import type { GalleryItem } from "@/data/types";

interface BentoLightboxProps {
  images: GalleryItem[];
  index: number | null;
  onClose: () => void;
}

function dimensionsFor(aspect: GalleryItem["aspect"]) {
  if (aspect === "aspect-square") return { width: 1, height: 1 };
  if (aspect === "aspect-video") return { width: 16, height: 9 };

  const dimensions = aspect.match(/^aspect-\[(\d+)\/(\d+)\]$/);
  return dimensions
    ? { width: Number(dimensions[1]), height: Number(dimensions[2]) }
    : { width: 4, height: 3 };
}

export default function BentoLightbox({ images, index, onClose }: BentoLightboxProps) {
  const lightboxRef = useRef<PhotoSwipeLightbox | null>(null);
  const onCloseRef = useRef(onClose);
  const slides = useMemo(
    () => images.map((image) => ({
      src: image.image,
      alt: image.label,
      ...dimensionsFor(image.aspect),
    })),
    [images]
  );

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const lightbox = new PhotoSwipeLightbox({
      pswpModule: () => import("photoswipe"),
      bgOpacity: 0.94,
      loop: slides.length > 2,
      wheelToZoom: true,
      imageClickAction: "zoom-or-close",
      escKey: true,
      arrowKeys: true,
      trapFocus: true,
      returnFocus: true,
      showHideAnimationType: "fade",
      showAnimationDuration: 240,
      hideAnimationDuration: 180,
      padding: { top: 56, bottom: 56, left: 32, right: 32 },
      mainClass: "science-photoswipe",
    });

    lightbox.on("close", () => onCloseRef.current());
    const handleKeyDown = (event: KeyboardEvent) => {
      const viewer = lightbox.pswp;
      if (!viewer?.isOpen) return;

      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        viewer.close();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        event.stopPropagation();
        viewer.prev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        event.stopPropagation();
        viewer.next();
      }
    };

    document.addEventListener("keydown", handleKeyDown, true);
    lightbox.init();
    lightboxRef.current = lightbox;

    return () => {
      document.removeEventListener("keydown", handleKeyDown, true);
      lightbox.destroy();
      lightboxRef.current = null;
    };
  }, [slides]);

  useEffect(() => {
    if (index === null || !lightboxRef.current) return;

    lightboxRef.current.loadAndOpen(index, slides);
  }, [index, slides]);

  return null;
}
