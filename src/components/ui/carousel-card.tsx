"use client";

import { useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import BentoLightbox from "@/components/bento-gallery-client";
import { ImageWithSkeleton } from "@/components/image-with-skeleton";
import type { GalleryItem } from "@/data/types";

interface CardData {
  imgUrl: string;
  content: string;
  caption?: string;
  subtitle?: string;
  aspect?: GalleryItem["aspect"];
  alt?: string;
}

interface CarouselProps {
  data?: CardData[];
  showCarousel?: boolean;
  cardsPerView?: number;
}

export default function Carousel({ data = [], showCarousel = true }: CarouselProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const images = useMemo<GalleryItem[]>(
    () => data.map((item) => ({
      image: item.imgUrl,
      label: item.alt ?? item.content,
      sublabel: item.subtitle ?? "",
      caption: item.caption,
      aspect: item.aspect ?? "aspect-video",
    })),
    [data]
  );

  function scroll(direction: -1 | 1) {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    scroller.scrollBy({
      left: direction * scroller.clientWidth * 0.9,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }

  if (data.length === 0) {
    return <p className="text-sm text-muted-foreground">No gallery photos have been added yet.</p>;
  }

  return (
    <div className="relative w-full">
      {showCarousel && data.length > 1 && (
        <div className="mb-4 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => scroll(-1)}
            className="custom-tooltip flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-ink transition-[background-color,transform] hover:bg-muted active:scale-95"
            aria-label="Scroll gallery backward"
            data-tooltip="Previous photos"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            className="custom-tooltip flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-ink transition-[background-color,transform] hover:bg-muted active:scale-95"
            aria-label="Scroll gallery forward"
            data-tooltip="Next photos"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      <div
        ref={scrollerRef}
        tabIndex={0}
        role="region"
        aria-label="Club photo carousel"
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            scroll(-1);
          } else if (event.key === "ArrowRight") {
            event.preventDefault();
            scroll(1);
          }
        }}
        className={
          showCarousel
            ? "flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2"
            : "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        }
      >
        {data.map((card, index) => (
          <button
            key={card.imgUrl}
            type="button"
            onClick={() => setActive(index)}
            className={
              showCarousel
                ? "group relative h-72 min-w-full snap-start overflow-hidden rounded-lg bg-muted text-left sm:min-w-[calc(50%-0.5rem)] lg:min-w-[calc(33.333%-0.75rem)]"
                : "group relative h-72 overflow-hidden rounded-lg bg-muted text-left"
            }
            aria-label={`Open ${card.content}`}
          >
            <ImageWithSkeleton
              src={card.imgUrl}
              alt={card.alt ?? card.content}
              fill
              quality={60}
              className="object-cover group-hover:scale-[1.025]"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            <span className="absolute inset-x-0 bottom-0 bg-black/65 px-4 py-3 text-white">
              <span className="block text-sm font-medium">{card.content}</span>
              {card.subtitle && (
                <span className="eyebrow mt-1 block text-[0.58rem] text-white/75">{card.subtitle}</span>
              )}
            </span>
          </button>
        ))}
      </div>

      <BentoLightbox
        images={images}
        index={active}
        onClose={() => setActive(null)}
      />
    </div>
  );
}
