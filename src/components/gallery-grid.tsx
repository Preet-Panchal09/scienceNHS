"use client";

import { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { EventGalleryItem } from "@/data/club-info";

interface ExtendedGalleryItem extends EventGalleryItem {
  shade?: string;
}

interface GalleryGridProps {
  gallery: ExtendedGalleryItem[];
}

export function GalleryGrid({ gallery }: GalleryGridProps) {
  const [active, setActive] = useState<number | null>(null);
  const item = active !== null ? gallery[active] : null;

  return (
    <>
      <div className="grid grid-cols-3 gap-3">
        {gallery.map((g, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`relative aspect-square overflow-hidden rounded-lg cursor-pointer group ${g.image ? "" : "photo-hatch"}`}
            style={{ background: g.shade }}
          >
            {g.image && (
              <Image
                src={g.image}
                alt={g.label}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 p-4">
              <p className="text-white text-xs font-medium leading-snug">{g.label}</p>
              <p className="eyebrow text-white/50 text-[0.55rem] mt-0.5">{g.sublabel}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {item && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setActive(null)}
        >
          <div
            className="relative w-full max-w-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              onClick={() => setActive(null)}
              className="absolute -top-10 right-0 text-white/70 hover:text-white transition-colors"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Image */}
            <div
              className={`relative w-full ${item.aspect || "aspect-video"} overflow-hidden rounded-t-lg ${item.image ? "" : "photo-hatch"}`}
              style={{ background: item.shade }}
            >
              {item.image && (
                <Image 
                  src={item.image} 
                  alt={item.label} 
                  fill 
                  className="object-contain" 
                />
              )}
            </div>

            {/* Caption */}
            <div className="bg-white rounded-b-lg px-6 py-4">
              <p className="font-medium text-ink text-sm mb-1">{item.label}</p>
              <p className="eyebrow text-[0.62rem] text-muted-foreground mb-3">{item.sublabel}</p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Placeholder caption — add a description for this photo here.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
