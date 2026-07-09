"use client";

import { useState, useEffect, useCallback } from 'react';
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { EventGalleryItem } from "@/data/club-info";
import BentoLightbox from "@/components/bento-gallery-client";

interface ExtendedGalleryItem extends EventGalleryItem {
  shade?: string;
}

interface GalleryGridProps {
  gallery: ExtendedGalleryItem[];
}

export function GalleryGrid({ gallery }: GalleryGridProps) {
  const [active, setActive] = useState<number | null>(null);
    const [page, setPage] = useState(0);
    const PAGE_SIZE = 9;
    const COLS = 3;
  const totalPages = Math.ceil(gallery.length / PAGE_SIZE);
  const displayedGallery = gallery.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (active === null) {
      // If no item is active, activate the first item of current page on any arrow key
      if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) {
        e.preventDefault();
        setActive(page * PAGE_SIZE);
      }
      return;
    }

    const startIndex = page * PAGE_SIZE;
    const endIndex = Math.min(startIndex + PAGE_SIZE, gallery.length);
    const displayedLength = endIndex - startIndex;
    const relIdx = active - startIndex;

    let nextRelIdx = relIdx;

    switch (e.key) {
      case "ArrowLeft":
        if (relIdx % COLS !== 0) nextRelIdx = relIdx - 1;
        break;
      case "ArrowRight":
        if (relIdx % COLS !== COLS - 1) nextRelIdx = relIdx + 1;
        break;
      case "ArrowUp":
        if (relIdx - COLS >= 0) nextRelIdx = relIdx - COLS;
        break;
      case "ArrowDown":
        if (relIdx + COLS < displayedLength) nextRelIdx = relIdx + COLS;
        break;
      default:
        return;
    }
    e.preventDefault();
    setActive(startIndex + nextRelIdx);
  }, [active, page]); // eslint-disable-line react-hooks/exhaustive-deps -- gallery is constant (imported from module)

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  return (
    <>
      <div className="grid grid-cols-3 gap-3">
        {displayedGallery.map((g, i) => {
          const actualIdx = page * PAGE_SIZE + i;
          return (
            <button
              key={actualIdx}
              title={g.sublabel}
              onClick={() => setActive(actualIdx)}
              className={`relative aspect-square overflow-hidden rounded-lg cursor-pointer group ${g.image ? "" : "photo-hatch"} ${active === actualIdx ? "ring-2 ring-primary" : ""}`}
              style={{ background: g.shade }}
            >
              {g.image && (
                <Image
                  src={g.image}
                  alt={g.label}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              )}
              <div className="absolute bottom-0 left-0 p-2 bg-black/50 via-transparent to-transparent" onClick={(e) => e.stopPropagation()}>
                <p className="text-white text-sm font-medium leading-snug">{g.label}</p>
                <p className="eyebrow text-white/50 text-[0.55rem] mt-0.5">{g.sublabel}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Page navigation arrows */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center mt-6">
          <button
            onClick={() => {
              setPage(prev => Math.max(prev - 1, 0));
              setActive(null);
            }}
            disabled={page === 0}
            className={`rounded-lg p-2 hover:bg-muted transition-colors disabled:opacity-50`}
          >
            <ArrowLeft className="h-5 w-5 text-ink" />
          </button>
          <span className="mx-4 text-sm text-muted-foreground">
            Page {page + 1} of {totalPages}
          </span>
          <button
            onClick={() => {
              setPage(prev => Math.min(prev + 1, totalPages - 1));
              setActive(null);
            }}
            disabled={page === totalPages - 1}
            className={`rounded-lg p-2 hover:bg-muted transition-colors disabled:opacity-50`}
          >
            <ArrowRight className="h-5 w-5 text-ink" />
          </button>
        </div>
      )}

      {/* Lightbox */}
      {active !== null && (
        <BentoLightbox
          image={{
            image: gallery[active].image,
            label: gallery[active].label,
            sublabel: gallery[active].sublabel,
            caption: "Placeholder caption — add a description for this photo here."
          }}
          onClose={() => setActive(null)}
        />
      )}
    </>
  );
}