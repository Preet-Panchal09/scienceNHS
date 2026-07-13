"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ImageWithSkeleton } from "@/components/image-with-skeleton";
import type { GalleryItem } from "@/data/types";

interface PhotoCarouselProps {
  slides: GalleryItem[];
}

export function PhotoCarousel({ slides }: PhotoCarouselProps) {
  const [current, setCurrent] = useState(0);

  if (slides.length === 0) return null;

  const safeCurrent = current % slides.length;
  const previous = () => setCurrent((safeCurrent - 1 + slides.length) % slides.length);
  const next = () => setCurrent((safeCurrent + 1) % slides.length);

  return (
    <div
      className="relative h-[70vh] min-h-[360px] max-h-[720px] overflow-hidden border-y border-border bg-surface-soft"
      role="region"
      aria-roledescription="carousel"
      aria-label="Event photos"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") previous();
        if (event.key === "ArrowRight") next();
      }}
    >
      <div
        className="flex h-full w-full transition-transform duration-500"
        style={{ transform: `translateX(-${safeCurrent * 100}%)` }}
      >
        {slides.map((slide, index) => (
          <figure
            key={slide.image}
            className="relative flex h-full w-full shrink-0 items-center justify-center bg-surface-soft"
            aria-hidden={index !== safeCurrent}
          >
            <ImageWithSkeleton
              src={slide.image}
              alt={slide.label}
              fill
              className="object-contain"
              sizes="100vw"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-black/65 px-6 py-4 text-white">
              <p className="font-serif text-lg">{slide.label}</p>
              <p className="mt-1 text-xs text-white/80">{slide.caption || slide.sublabel}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={previous}
            className="absolute left-4 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-surface/90 text-ink transition-[background-color,transform] hover:bg-surface active:scale-95"
            aria-label="Show previous event photo"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={next}
            className="absolute right-4 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-surface/90 text-ink transition-[background-color,transform] hover:bg-surface active:scale-95"
            aria-label="Show next event photo"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <div className="absolute left-1/2 top-4 z-20 flex -translate-x-1/2 gap-1.5" aria-label={`Photo ${safeCurrent + 1} of ${slides.length}`}>
            {slides.map((slide, index) => (
              <button
                key={slide.image}
                type="button"
                onClick={() => setCurrent(index)}
                className={index === safeCurrent ? "h-2 w-5 rounded-full bg-primary" : "h-2 w-2 rounded-full bg-white/70"}
                aria-label={`Show photo ${index + 1}`}
                aria-current={index === safeCurrent ? "true" : undefined}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
