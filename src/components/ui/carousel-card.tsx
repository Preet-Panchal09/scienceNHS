"use client";

import { useMemo } from "react";
import { Infinite3DGallery } from "@/components/infinite-3d-gallery";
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
}

export default function Carousel({ data = [] }: CarouselProps) {
  const slides = useMemo<GalleryItem[]>(
    () => data.map((item) => ({
      image: item.imgUrl,
      alt: item.alt,
      label: item.content,
      sublabel: item.subtitle ?? "",
      caption: item.caption,
      aspect: item.aspect ?? "aspect-video",
    })),
    [data]
  );

  return <Infinite3DGallery slides={slides} ariaLabel="Club photo gallery" />;
}
