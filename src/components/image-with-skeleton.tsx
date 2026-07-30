import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/utils";

export function ImageWithSkeleton({
  alt,
  className,
  ...props
}: ImageProps) {
  return (
    <>
      <span
        aria-hidden="true"
        className="image-skeleton absolute inset-0"
      />
      <Image
        {...props}
        alt={alt}
        suppressHydrationWarning
        className={cn(
          "transition-transform duration-500 ease-[var(--ease-out)]",
          className
        )}
      />
    </>
  );
}
