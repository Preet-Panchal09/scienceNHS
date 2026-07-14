"use client";

import { useState } from "react";
import BentoLightbox from "@/components/bento-gallery-client";
import { ImageWithSkeleton } from "@/components/image-with-skeleton";
import { BentoCard, BentoGrid } from "@/components/ui/bento-grid";
import { homeGallery } from "@/data/home-gallery";

const bentoImages = homeGallery.slice(0, 4).map((slide, index) => ({
  ...slide,
  label: ["Experiments in motion", "Learning by doing", "Student-led science", "A chapter in action"][index],
  sublabel: ["Community outreach", "Hands-on learning", "Center Grove", "Science NHS"][index],
  gridColumnStart: index === 0 || index === 2 ? 1 : 6,
  gridColumnSpan: index === 0 || index === 2 ? 5 : 4,
  gridRowStart: index === 0 || index === 1 ? 1 : index === 2 ? 5 : 6,
  gridRowSpan: index === 0 || index === 3 ? 4 : 5,
}));

export function HomeGallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <>
      <section className="section-reveal border-y border-border border-t-primary bg-surface py-20 lg:border-t-4 lg:py-28" aria-labelledby="gallery-heading">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 grid gap-5 border-b border-ink/20 pb-6 md:grid-cols-[1fr_1fr] md:items-end">
            <div>
              <p className="eyebrow mb-3 text-primary">Field notes</p>
              <h2 id="gallery-heading" className="display text-4xl text-ink sm:text-5xl">See the chapter at work.</h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground md:justify-self-end">
              Real moments from member activities, school events, and science outreach across the Center Grove community.
            </p>
          </div>
          <BentoGrid className="h-[500px] w-full min-h-0 gap-2 aspect-auto sm:h-auto sm:min-h-[500px] sm:aspect-[9/7] lg:gap-3">
            {bentoImages.map((slide, index) => (
              <BentoCard
                key={slide.image}
                name={slide.label}
                background={
                  <ImageWithSkeleton
                    src={slide.image}
                    alt={slide.label}
                    fill
                    quality={60}
                    className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                    sizes={slide.gridColumnSpan === 5
                      ? "(max-width: 1280px) 55vw, 44rem"
                      : "(max-width: 1280px) 45vw, 35rem"}
                    fetchPriority="low"
                  />
                }
                description={slide.sublabel}
                overlayPosition="bottom"
                gridColumnStart={slide.gridColumnStart}
                gridColumnSpan={slide.gridColumnSpan}
                gridRowStart={slide.gridRowStart}
                gridRowSpan={slide.gridRowSpan}
                onImageClick={() => setActiveIndex(index)}
              />
            ))}
          </BentoGrid>
        </div>
      </section>

      <BentoLightbox images={bentoImages} index={activeIndex} onClose={() => setActiveIndex(null)} />
    </>
  );
}
