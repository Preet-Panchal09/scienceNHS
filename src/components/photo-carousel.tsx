"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, ImageIcon } from "lucide-react";
import Image from "next/image";
import { EventGalleryItem } from "@/data/club-info";

interface PhotoCarouselProps {
  slides: EventGalleryItem[];
}

const PLACEHOLDER_COLORS = [
  "bg-zinc-100",
  "bg-red-50",
  "bg-zinc-200",
  "bg-red-100",
  "bg-zinc-100",
];

export function PhotoCarousel({ slides }: PhotoCarouselProps) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length === 0) return;
    const id = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, 4000);
    return () => clearInterval(id);
  }, [paused, slides.length]);

  if (slides.length === 0) {
    return null;
  }

  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length);
  const next = () => setCurrent((c) => (c + 1) % slides.length);

  return (
      <section
        className="relative overflow-hidden bg-white border-b border-border"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        style={{ height: "80vh", maxHeight: "80vh" }}
      >
        {/* Sliding track */}
        <div
          className="flex w-full h-full"
          style={{
            transform: `translateX(-${current * 100}%)`,
            transition: "transform 600ms cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        >
          {slides.map((slide, i) => (
            <div
              key={i}
              className={`shrink-0 w-full h-full flex items-center justify-center relative ${PLACEHOLDER_COLORS[i % PLACEHOLDER_COLORS.length]}`}
              style={{ minWidth: "100%" }}
            >
              {slide.image ? (
                <>
                  <div className="w-full h-full flex items-center justify-center">
                    <Image
                      src={slide.image}
                      alt={slide.label}
                      fill
                      className="object-contain"
                      priority={i === 0}
                      sizes="50vw"
                    />
                  </div>
                  <div className="absolute inset-0 bg-black/20" />
                </>
              ) : (
                <>
                  <ImageIcon className="h-10 w-10 text-zinc-300 mb-4 relative z-10" strokeWidth={1} />
                  <p className="font-serif text-xl text-ink mb-1 relative z-10">{slide.label}</p>
                  <p className="eyebrow text-xs text-muted-foreground relative z-10">{slide.sublabel}</p>
                </>
              )}
              <div className="absolute bottom-6 left-6 right-6 text-white z-10">
                <p className="font-serif text-xl mb-1 drop-shadow-md">{slide.label}</p>
                <p className="text-xs text-white/80 drop-shadow-sm">{slide.sublabel}</p>
              </div>
            </div>
          ))}
        </div>

      {/* Prev / Next */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-white/80 border border-border flex items-center justify-center text-ink hover:bg-white transition-colors z-20"
        aria-label="Previous"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-white/80 border border-border flex items-center justify-center text-ink hover:bg-white transition-colors z-20"
        aria-label="Next"
      >
        <ChevronRight className="h-4 w-4" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${i === current ? "w-5 bg-primary" : "w-1.5 bg-zinc-300"}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
