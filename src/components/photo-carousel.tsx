import { Infinite3DGallery } from "@/components/infinite-3d-gallery";
import type { GalleryItem } from "@/data/types";

interface PhotoCarouselProps {
  slides: GalleryItem[];
}

export function PhotoCarousel({ slides }: PhotoCarouselProps) {
  return <Infinite3DGallery slides={slides} ariaLabel="Event photos" />;
}
