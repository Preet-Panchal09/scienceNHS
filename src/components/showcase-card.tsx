"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { Showcase } from "@/data/types";
import { ImageWithSkeleton } from "@/components/image-with-skeleton";

type ShowcaseWithGallery = Showcase & {
  gallery?: string[];
};

function truncate(text: string, length = 100) {
  if (text.length <= length) {
    return text;
  }

  return `${text.slice(0, length).trimEnd()}…`;
}

export function ShowcaseCard({
  showcase,
  eager = false,
}: {
  showcase: ShowcaseWithGallery;
  eager?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  const images =
    showcase.gallery && showcase.gallery.length > 0
      ? showcase.gallery
      : [showcase.photo];

  useEffect(() => {
    if (!open) {
      document.body.style.overflow = "";
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }

      if (images.length <= 1) {
        return;
      }

      if (event.key === "ArrowLeft") {
        setActiveImage((current) =>
          current === 0 ? images.length - 1 : current - 1,
        );
      }

      if (event.key === "ArrowRight") {
        setActiveImage((current) =>
          current === images.length - 1 ? 0 : current + 1,
        );
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, images.length]);

  const handleOpen = () => {
    setActiveImage(0);
    setOpen(true);
  };

  const handleCardKeyDown = (
    event: React.KeyboardEvent<HTMLElement>,
  ) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleOpen();
    }
  };

  return (
    <>
      <article
        role="button"
        tabIndex={0}
        onClick={handleOpen}
        onKeyDown={handleCardKeyDown}
        aria-label={`View full showcase for ${showcase.name}`}
        className="group flex h-full cursor-pointer flex-col overflow-hidden border border-border bg-surface transition-[border-color,transform,box-shadow] duration-200 ease-[var(--ease-out)] hover:-translate-y-1 hover:border-primary/45 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      >
        <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-surface-soft">
          <ImageWithSkeleton
            src={showcase.photo}
            alt={`Portrait of ${showcase.name}`}
            fill
            quality={85}
            loading={eager ? "eager" : "lazy"}
            fetchPriority={eager ? "high" : "low"}
            sizes="(max-width: 767px) calc(100vw - 3rem), (max-width: 1280px) calc(50vw - 2.5rem), 38rem"
            className="object-cover transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.02]"
            style={{
              objectPosition: showcase.photoPosition ?? "center",
            }}
          />

          <span className="absolute left-0 top-0 border-b border-r border-border bg-paper px-4 py-2 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-primary">
            {showcase.group}
          </span>

          <span className="absolute bottom-3 right-3 bg-paper/90 px-3 py-1.5 font-mono text-[0.6rem] font-semibold uppercase tracking-[0.1em] text-ink opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
            View story
          </span>
        </div>

        <div className="flex flex-1 flex-col p-6 sm:p-8">
          <div className="mb-7 grid gap-2 border-b border-border pb-5 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
              <h2 className="display text-[1.75rem] text-ink sm:text-[2rem]">
                {showcase.name}
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                {showcase.currentPath}
              </p>
            </div>

            <p className="eyebrow text-[0.62rem] text-primary">
              {showcase.classYear}
            </p>
          </div>

          <blockquote className="relative mb-7 flex-1 pl-7 font-serif text-[1.2rem] leading-[1.45] text-ink sm:text-[1.35rem]">
            <span
              aria-hidden="true"
              className="absolute left-0 top-[-0.18rem] text-[2.5rem] leading-none text-primary"
            >
              “
            </span>

            {truncate(showcase.quote, 100)}
          </blockquote>

          <div className="grid gap-4 border-t border-border pt-5 sm:grid-cols-[8.5rem_1fr]">
            <div>
              <p className="eyebrow mb-1 text-[0.58rem] text-muted-foreground">
                Focus
              </p>

              <p className="text-sm font-medium text-ink">
                {showcase.focus}
              </p>
            </div>

            <div>
              <p className="eyebrow mb-1 text-[0.58rem] text-muted-foreground">
                Their story
              </p>

              <p className="text-sm leading-relaxed text-muted-foreground">
                {truncate(showcase.contribution, 100)}
              </p>
            </div>
          </div>
        </div>
      </article>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/80 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${showcase.name} showcase`}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setOpen(false);
            }
          }}
        >
          <div className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden border border-border bg-paper shadow-2xl">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="absolute right-4 top-4 z-30 flex h-10 w-10 items-center justify-center border border-border bg-paper/90 text-xl text-ink backdrop-blur-sm transition-colors hover:bg-surface-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label="Close showcase"
            >
              ×
            </button>

            <div className="relative bg-black">
              <div className="relative aspect-[16/9] max-h-[55vh] w-full">
                <Image
                  src={images[activeImage]}
                  alt={`${showcase.name} — image ${activeImage + 1}`}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 1152px"
                  className="object-contain"
                  style={{
                    objectPosition:
                      activeImage === 0
                        ? showcase.photoPosition ?? "center"
                        : "center",
                  }}
                />

                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImage((current) =>
                          current === 0 ? images.length - 1 : current - 1,
                        )
                      }
                      className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-paper/90 text-xl text-ink shadow transition hover:bg-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      aria-label="Previous image"
                    >
                      ←
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setActiveImage((current) =>
                          current === images.length - 1 ? 0 : current + 1,
                        )
                      }
                      className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-paper/90 text-xl text-ink shadow transition hover:bg-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      aria-label="Next image"
                    >
                      →
                    </button>

                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/70 px-3 py-1 font-mono text-[0.65rem] text-white">
                      {activeImage + 1} / {images.length}
                    </div>
                  </>
                )}
              </div>

              {images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto border-t border-white/10 bg-black p-3">
                  {images.map((image, index) => (
                    <button
                      key={`${image}-${index}`}
                      type="button"
                      onClick={() => setActiveImage(index)}
                      className={`relative h-16 w-24 shrink-0 overflow-hidden border-2 transition ${
                        index === activeImage
                          ? "border-primary"
                          : "border-transparent opacity-60 hover:opacity-100"
                      }`}
                      aria-label={`View image ${index + 1}`}
                    >
                      <Image
                        src={image}
                        alt=""
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="overflow-y-auto p-6 sm:p-10">
              <div className="mb-6 flex flex-wrap items-start justify-between gap-4 border-b border-border pb-6">
                <div>
                  <p className="eyebrow mb-2 text-[0.65rem] text-primary">
                    {showcase.group}
                  </p>

                  <h2 className="display text-3xl text-ink sm:text-4xl">
                    {showcase.name}
                  </h2>

                  <p className="mt-1 text-sm text-muted-foreground">
                    {showcase.currentPath}
                  </p>
                </div>

                <p className="eyebrow text-[0.65rem] text-primary">
                  {showcase.classYear}
                </p>
              </div>

              <div className="grid gap-8 md:grid-cols-[1fr_18rem]">
                <div>
                  <blockquote className="relative pl-7 font-serif text-xl leading-relaxed text-ink sm:text-2xl">
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-[-0.25rem] text-4xl leading-none text-primary"
                    >
                      “
                    </span>

                    {showcase.quote}
                  </blockquote>

                  <div className="mt-8 border-t border-border pt-8">
                    <p className="eyebrow mb-3 text-[0.6rem] text-muted-foreground">
                      Their story
                    </p>

                    <p className="text-base leading-7 text-muted-foreground">
                      {showcase.contribution}
                    </p>
                  </div>
                </div>

                <div className="h-fit border-l border-border pl-6">
                  <p className="eyebrow mb-2 text-[0.6rem] text-muted-foreground">
                    Focus
                  </p>

                  <p className="font-medium text-ink">
                    {showcase.focus}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}