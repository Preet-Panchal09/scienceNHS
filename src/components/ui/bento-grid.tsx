import { type ComponentPropsWithoutRef, type ReactNode } from "react"

import { cn } from "@/lib/utils"

interface BentoGridProps extends ComponentPropsWithoutRef<"div"> {
  children: ReactNode
  className?: string
}

interface BentoCardProps extends ComponentPropsWithoutRef<"div"> {
  name: string
  className?: string
  background: ReactNode
  Icon?: React.ElementType
  description: string
  overlayPosition?: "bottom" | "center"
  aspectRatio?: string
  gridColumnStart?: number
  gridColumnSpan?: number
  gridRowStart?: number
  gridRowSpan?: number
  onImageClick?: () => void
}

const BentoGrid = ({ children, className, ...props }: BentoGridProps) => {
  return (
    <div
      className={cn(
        "grid grid-cols-9 grid-rows-9 gap-2 lg:gap-3",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

const BentoCard = ({
  name,
  className,
  background,
  Icon,
  description,
  overlayPosition = "bottom",
  aspectRatio,
  gridColumnStart,
  gridColumnSpan,
  gridRowStart,
  gridRowSpan,
  onImageClick,
  ...props
}: BentoCardProps) => {
  // If no explicit grid placement, use default styling (for other uses)
  const hasExplicitPlacement = gridColumnStart !== undefined && gridRowStart !== undefined
  
  // Use proper grid template spans via inline style
  const finalStyle = hasExplicitPlacement ? {
    gridColumn: gridColumnStart && gridColumnSpan ? `${gridColumnStart} / span ${gridColumnSpan}` : undefined,
    gridRow: gridRowStart && gridRowSpan ? `${gridRowStart} / span ${gridRowSpan}` : undefined,
  } : {}

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-md border border-border",
        // Remove masonry styles when using explicit grid
        hasExplicitPlacement && "break-inside-auto",
        // light styles
        "bg-surface-soft transform-gpu",
        className
      )}
      style={hasExplicitPlacement ? finalStyle : (aspectRatio ? { aspectRatio } : undefined)}
      {...props}
    >
      <div className="absolute inset-0 overflow-hidden">
        {onImageClick ? (
          <button
            type="button"
            onClick={onImageClick}
            className="absolute inset-0 w-full h-full cursor-pointer"
            aria-label={`View ${name} in lightbox`}
          >
            {background}
          </button>
        ) : (
          background
        )}
      </div>

      {/* Gradient overlay for readability */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

      {/* Content overlay */}
            <div className={cn(
              "pointer-events-none relative z-10 p-4 sm:p-5",
              overlayPosition === "bottom" ? "flex flex-col items-start" : "flex flex-col items-center text-center"
            )}>
        {Icon && (
          <div className="mb-2 sm:mb-3 opacity-90">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 sm:h-10 sm:w-10">
              <Icon className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
            </div>
          </div>
        )}
        <h3 className="font-serif text-base sm:text-lg text-white leading-tight mb-1 drop-shadow-sm">
          {name}
        </h3>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed drop-shadow-sm">
          {description}
        </p>
      </div>

      {/* Subtle hover overlay */}
      <div className="pointer-events-none absolute inset-0 transition-opacity duration-300 group-hover:bg-black/10" />
    </div>
  )
}

export { BentoCard, BentoGrid }
