"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import BentoLightbox from "@/components/bento-gallery-client";
import { ImageWithSkeleton } from "@/components/image-with-skeleton";
import type { GalleryItem } from "@/data/types";
import { getGalleryImageAlt } from "@/lib/gallery";

interface PhotoCarouselProps {
  slides: GalleryItem[];
}

export function PhotoCarousel({ slides }: PhotoCarouselProps) {
  const [current, setCurrent] = useState(0);
  const [active, setActive] = useState<number | null>(null);

  if (slides.length === 0) return null;

  const safeCurrent = current % slides.length;
  const previous = () => setCurrent((safeCurrent - 1 + slides.length) % slides.length);
  const next = () => setCurrent((safeCurrent + 1) % slides.length);

  return (
    <>
      <div
        className="relative h-[62vh] min-h-[360px] max-h-[700px] overflow-hidden border border-border bg-ink"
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
          className="flex h-full w-full transition-transform duration-500 ease-[var(--ease-emphasized)]"
          style={{ transform: `translateX(-${safeCurrent * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <figure
              key={slide.image}
              className="relative flex h-full w-full shrink-0 items-center justify-center bg-ink"
              aria-hidden={index !== safeCurrent}
            >
              <button
                type="button"
                onClick={() => setActive(index)}
                tabIndex={index === safeCurrent ? 0 : -1}
                className="group absolute inset-0 cursor-pointer"
                aria-label={`Open ${slide.label} in the photo viewer`}
              >
                <ImageWithSkeleton
                  src={slide.image}
                  alt={getGalleryImageAlt(slide)}
                  fill
                  className="object-contain"
                  sizes="(max-width: 1280px) 100vw, 80rem"
                />
                <span className="absolute right-5 top-5 flex items-center gap-2 border border-white/35 bg-ink/65 px-3 py-2 text-xs font-semibold text-white opacity-90 backdrop-blur-sm transition-opacity duration-150 group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Enlarge
                </span>
              </button>
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,transparent,oklch(.13_.012_25/.88))] px-6 pb-6 pt-16 text-white sm:px-8 sm:pb-8">
                <p className="font-serif text-lg">{slide.label}</p>
                <p className="mt-1 max-w-2xl text-xs leading-5 text-white/75">{slide.caption || slide.sublabel}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={previous}
              className="custom-tooltip absolute left-4 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-ink/70 text-white transition-[background-color,transform] hover:bg-ink active:scale-95"
              aria-label="Show previous event photo"
              data-tooltip="Previous photo"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={next}
              className="custom-tooltip absolute right-4 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-ink/70 text-white transition-[background-color,transform] hover:bg-ink active:scale-95"
              aria-label="Show next event photo"
              data-tooltip="Next photo"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <div className="absolute left-1/2 top-5 z-20 flex -translate-x-1/2 gap-1.5" aria-label={`Photo ${safeCurrent + 1} of ${slides.length}`}>
              {slides.map((slide, index) => (
                <button
                  key={slide.image}
                  type="button"
                  onClick={() => setCurrent(index)}
                  className={index === safeCurrent ? "custom-tooltip tooltip-below h-2 w-5 rounded-full bg-primary" : "custom-tooltip tooltip-below h-2 w-2 rounded-full bg-white/70"}
                  aria-label={`Show photo ${index + 1}`}
                  data-tooltip={`Photo ${index + 1}`}
                  aria-current={index === safeCurrent ? "true" : undefined}
                />
              ))}
            </div>
          </>
        )}
      </div>
      <BentoLightbox images={slides} index={active} onClose={() => setActive(null)} />
    </>
  );
}
