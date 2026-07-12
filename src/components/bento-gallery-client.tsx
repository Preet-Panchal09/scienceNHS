"use client"

import { useEffect, useRef } from "react"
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
  const closeRef = useRef<HTMLButtonElement>(null)
  const originalStyles = useRef({ overflow: "", paddingRight: "" })

  // Escape to close
  useEffect(() => {
    if (!image) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [image, onClose])

  // Scroll lock + focus management
  useEffect(() => {
    if (!image) return

    const body = document.body
    originalStyles.current.overflow = body.style.overflow
    originalStyles.current.paddingRight = body.style.paddingRight

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
    body.style.overflow = "hidden"
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`
    }

    // Move focus to close button for a11y
    closeRef.current?.focus()

    return () => {
      body.style.overflow = originalStyles.current.overflow
      body.style.paddingRight = originalStyles.current.paddingRight
    }
  }, [image])

  if (!image) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
    >
      <div
        className="relative w-full max-w-4xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          ref={closeRef}
          onClick={onClose}
          className="absolute -top-12 right-0 p-2 text-white/70 hover:text-white transition-colors rounded-full hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/50"
          aria-label="Close lightbox"
        >
          <X className="h-6 w-6" />
        </button>

        {/* Image — constrain via max-h on the image itself so it scales down */}
        <div className="relative w-full bg-gray-900 rounded-t-lg overflow-hidden flex items-center justify-center">
          <Image
            src={image.image}
            alt={image.label}
            width={1200}
            height={800}
            className="max-w-full max-h-[70vh] w-auto h-auto object-contain"
            priority
            sizes="(max-width: 896px) 100vw, 896px"
          />
        </div>

        {/* Caption */}
        <div className="bg-white dark:bg-zinc-900 rounded-b-lg px-6 py-4">
          <p id="lightbox-title" className="font-medium text-gray-900 dark:text-white text-sm mb-1">
            {image.label}
          </p>
          <p className="text-[0.62rem] uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3">
            {image.sublabel}
          </p>
          <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
            {image.caption}
          </p>
        </div>
      </div>
    </div>
  )
}