"use client";

import { useEffect, useMemo, useRef } from "react";
import { getImageProps } from "next/image";
import type PhotoSwipeLightbox from "photoswipe/lightbox";
import type { GalleryItem } from "@/data/types";

interface BentoLightboxProps {
  images: GalleryItem[];
  index: number | null;
  onClose: () => void;
}

function dimensionsFor(image: GalleryItem) {
  if (
    image.width &&
    image.height &&
    Number.isFinite(image.width) &&
    Number.isFinite(image.height)
  ) {
    return { width: image.width, height: image.height };
  }

  const displayWidth = 1600;

  if (image.aspect === "aspect-square") return { width: displayWidth, height: displayWidth };
  if (image.aspect === "aspect-video") return { width: displayWidth, height: 900 };

  const dimensions = image.aspect.match(/^aspect-\[(\d+)\/(\d+)\]$/);
  return dimensions
    ? {
        width: displayWidth,
        height: Math.round(displayWidth * Number(dimensions[2]) / Number(dimensions[1])),
      }
    : { width: displayWidth, height: 1200 };
}

function slideFor(image: GalleryItem) {
  const dimensions = dimensionsFor(image);
  const { props } = getImageProps({
    src: image.image,
    alt: image.label,
    width: dimensions.width,
    height: dimensions.height,
    sizes: "100vw",
  });

  return {
    src: props.src,
    srcset: props.srcSet,
    alt: image.label,
    ...dimensions,
  };
}

async function createLightbox(
  slides: ReturnType<typeof slideFor>[],
  onClose: () => void
) {
  const { default: PhotoSwipeLightbox } = await import("photoswipe/lightbox");
  const lightbox = new PhotoSwipeLightbox({
    pswpModule: () => import("photoswipe"),
    dataSource: slides,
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

  lightbox.on("close", onClose);
  const handleKeyDown = (event: KeyboardEvent) => {
    const viewer = lightbox.pswp;
    if (!viewer) return;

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
  lightbox.on("destroy", () => {
    document.removeEventListener("keydown", handleKeyDown, true);
  });
  lightbox.init();
  return lightbox;
}

export default function BentoLightbox({ images, index, onClose }: BentoLightboxProps) {
  const lightboxRef = useRef<PhotoSwipeLightbox | null>(null);
  const onCloseRef = useRef(onClose);
  const slides = useMemo(
    () => images.map(slideFor),
    [images]
  );

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    return () => {
      lightboxRef.current?.destroy();
      lightboxRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (index === null) return;

    let cancelled = false;
    const targetIndex = index;

    async function open() {
      let lightbox = lightboxRef.current;

      if (!lightbox) {
        lightbox = await createLightbox(slides, () => onCloseRef.current());

        if (cancelled) {
          lightbox.destroy();
          return;
        }

        lightboxRef.current = lightbox;
      }

      lightbox.loadAndOpen(targetIndex, slides);
    }

    void open();

    return () => {
      cancelled = true;
    };
  }, [index, slides]);

  return null;
}
