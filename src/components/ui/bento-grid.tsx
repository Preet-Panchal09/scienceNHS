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
  description: string
  gridColumnStart: number
  gridColumnSpan: number
  gridRowStart: number
  gridRowSpan: number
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
  description,
  gridColumnStart,
  gridColumnSpan,
  gridRowStart,
  gridRowSpan,
  onImageClick,
  ...props
}: BentoCardProps) => {
  const placement = {
    gridColumn: `${gridColumnStart} / span ${gridColumnSpan}`,
    gridRow: `${gridRowStart} / span ${gridRowSpan}`,
  }

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-md border border-border bg-surface-soft transform-gpu",
        className
      )}
      style={placement}
      {...props}
    >
      <div className="absolute inset-0 overflow-hidden">
        {onImageClick ? (
          <button
            type="button"
            onClick={onImageClick}
            className="absolute inset-0 h-full w-full cursor-pointer"
            aria-label={`View ${name} in lightbox`}
          >
            {background}
          </button>
        ) : (
          background
        )}
      </div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-start justify-end p-4 sm:p-5">
        <h3 className="mb-1 font-serif text-base leading-tight text-white drop-shadow-sm sm:text-lg">
          {name}
        </h3>
        <p className="text-xs leading-relaxed text-white/80 drop-shadow-sm sm:text-sm">
          {description}
        </p>
      </div>

      <div className="pointer-events-none absolute inset-0 transition-opacity duration-300 group-hover:bg-black/10" />
    </div>
  )
}

export { BentoCard, BentoGrid }
