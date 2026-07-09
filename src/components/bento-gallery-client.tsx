"use client"

import { useEffect, useCallback } from "react"
import Image from "next/image"
import { X } from "lucide-react"

interface GalleryImage {
  image: string
  label: string
  sublabel: string
  caption: string
}

interface BentoLightboxProps {
  image: GalleryImage | null
  onClose: () => void
}

export default function BentoLightbox({ image, onClose }: BentoLightboxProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    },
    [onClose]
  )

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [handleKeyDown])

  useEffect(() => {
    if (!image) return
    const originalOverflow = document.body.style.overflow
    const originalPaddingRight = document.body.style.paddingRight
    const scrollBarWidth = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    document.body.style.paddingRight = `${scrollBarWidth}px`
    return () => {
      document.body.style.overflow = originalOverflow
      document.body.style.paddingRight = originalPaddingRight
    }
  }, [image])

  if (!image) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
             onClick={onClose}
             role="dialog"
             aria-modal="true"
      aria-label="Image lightbox"
    >
      <div
        className="relative w-full max-w-4xl max-h-full"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute -top-10 right-0 text-white/70 hover:text-white transition-colors"
          aria-label="Close lightbox"
        >
          <X className="h-6 w-6" />
        </button>

        {/* Image — object-contain to preserve natural aspect ratio */}
        <div className="relative w-full bg-gray-900 rounded-t-lg overflow-hidden max-h-[70vh]">
          <Image
            src={image.image}
            alt={image.label}
            width={1200}
            height={800}
            className="w-full h-auto object-contain"
            priority
            sizes="(max-width: 896px) 100vw, 896px"
          />
        </div>

        {/* Caption */}

        <div className="bg-white rounded-b-lg px-6 py-4">
          <p className="font-medium text-ink text-sm mb-1">{image.label}</p>
          <p className="eyebrow text-[0.62rem] text-muted-foreground mb-3">{image.sublabel}</p>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {image.caption}
          </p>
        </div>
      </div>
    </div>
  )
}