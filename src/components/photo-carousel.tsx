"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, ImageIcon } from "lucide-react";

const slides = [
  { label: "Science Lab Night", sub: "Elementary School Outreach · Feb 2025" },
  { label: "Member Photo", sub: "SNHS Chapter #1042 · 2024–25" },
  { label: "Experiment Stations", sub: "Polymer Science & Chemical Reactions" },
  { label: "Volunteer Setup", sub: "25 Volunteers Preparing the Gym" },
  { label: "Students in Action", sub: "150+ Elementary Students Attend" },
];

const PLACEHOLDER_COLORS = [
  "bg-zinc-100",
  "bg-red-50",
  "bg-zinc-200",
  "bg-red-100",
  "bg-zinc-100",
];

export function PhotoCarousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length);
  const next = () => setCurrent((c) => (c + 1) % slides.length);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, 4000);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <section
      className="relative overflow-hidden bg-white border-b border-border"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Sliding track */}
      <div
        className="flex w-full"
        style={{
          transform: `translateX(-${current * 100}%)`,
          transition: "transform 600ms cubic-bezier(0.4, 0, 0.2, 1)",
          aspectRatio: "16/6",
        }}
      >
        {slides.map((slide, i) => (
          <div
            key={i}
            className={`shrink-0 w-full h-full flex flex-col items-center justify-center ${PLACEHOLDER_COLORS[i]}`}
            style={{ minWidth: "100%" }}
          >
            <ImageIcon className="h-10 w-10 text-zinc-300 mb-4" strokeWidth={1} />
            <p className="font-serif text-xl text-ink mb-1">{slide.label}</p>
            <p className="eyebrow text-xs text-muted-foreground">{slide.sub}</p>
            <p className="mt-3 text-[0.65rem] text-muted-foreground/50 tracking-wider uppercase">
              Replace with real photo
            </p>
          </div>
        ))}
      </div>

      {/* Prev / Next */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-white/80 border border-border flex items-center justify-center text-ink hover:bg-white transition-colors"
        aria-label="Previous"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-white/80 border border-border flex items-center justify-center text-ink hover:bg-white transition-colors"
        aria-label="Next"
      >
        <ChevronRight className="h-4 w-4" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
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
