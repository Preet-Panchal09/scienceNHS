'use client'
import { useState, useRef, useCallback } from "react"
import Image from "next/image"

interface CardData {
  imgUrl: string
  content: string
  caption?: string
}

interface CardProps {
  data?: CardData[]
  showCarousel?: boolean
  cardsPerView?: number
}

const Card = ({ data, showCarousel = true, cardsPerView = 3 }: CardProps) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const isSingleCard = data?.length === 1
  const [isAnimating, setIsAnimating] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState<number | null>(null)

  const activeItem = active !== null ? data?.[active] : null

  const SLIDE_BY = 3
  // Each card's share of the track width
  const cardTrackPercent = 100 / (cardsPerView + SLIDE_BY)
  // How far to translate for a 3-card slide
  const slideAmount = SLIDE_BY * cardTrackPercent

  const nextSlide = useCallback(() => {
    if (isAnimating || !showCarousel) return
    if ((data?.length ?? 0) <= cardsPerView) return

    setIsAnimating(true)
    const nextIndex = (currentIndex + SLIDE_BY) % (data?.length ?? 0)

    if (containerRef.current) {
      containerRef.current.style.transition = "transform 500ms ease"
      containerRef.current.style.transform = `translateX(-${slideAmount}%)`

      setTimeout(() => {
        setCurrentIndex(nextIndex)
        if (containerRef.current) {
          containerRef.current.style.transition = "none"
          containerRef.current.style.transform = "translateX(0)"
          void containerRef.current.offsetWidth
          setIsAnimating(false)
        }
      }, 500)
    }
  }, [currentIndex, data, isAnimating, showCarousel, cardsPerView, slideAmount])

  const prevSlide = useCallback(() => {
    if (isAnimating || !showCarousel) return
    if ((data?.length ?? 0) <= cardsPerView) return

    setIsAnimating(true)
    const prevIndex = (currentIndex - SLIDE_BY + (data?.length ?? 0)) % (data?.length ?? 0)

    if (containerRef.current) {
      containerRef.current.style.transition = "none"
      containerRef.current.style.transform = `translateX(-${slideAmount}%)`
      setCurrentIndex(prevIndex)
      void containerRef.current.offsetWidth
      containerRef.current.style.transition = "transform 500ms ease"
      containerRef.current.style.transform = "translateX(0)"

      setTimeout(() => {
        setIsAnimating(false)
      }, 500)
    }
  }, [currentIndex, data, isAnimating, showCarousel, cardsPerView, slideAmount])

  interface VisibleCard {
    card: CardData;
    dataIndex: number;
  }

  const getVisibleCards = useCallback(() => {
    if (!showCarousel) return (data ?? []).map((card, dataIndex): VisibleCard => ({ card, dataIndex }));
    const visibleCards: VisibleCard[] = []
    const totalCards = data?.length ?? 0
    // Render cardsPerView + 3 so 3 can slide out and 3 can slide in
    for (let i = 0; i < cardsPerView + SLIDE_BY; i++) {
      const index = (currentIndex + i) % totalCards
      if (data?.[index]) {
        visibleCards.push({ card: data[index], dataIndex: index })
      }
    }
    return visibleCards
  }, [currentIndex, data, showCarousel, cardsPerView])

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      prevSlide()
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      nextSlide()
    }
  }, [prevSlide, nextSlide])

  if (!data || data.length === 0) {
    return <div>No card data available</div>
  }

  return (
    <div className="w-full px-4">
      <div
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className={`${isSingleCard ? 'max-w-sm mx-auto' : 'w-full'} relative outline-none focus:ring-2 focus:ring-blue-500 rounded-lg`}
      >
        {/* Carousel Controls */}
        {showCarousel && (data?.length ?? 0) > cardsPerView && (
          <>
            <button
              onClick={prevSlide}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-all duration-300 disabled:opacity-30"
              disabled={isAnimating}
              aria-label="Previous slide"
            >
              &larr;
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-all duration-300 disabled:opacity-30"
              disabled={isAnimating}
              aria-label="Next slide"
            >
              &rarr;
            </button>
          </>
        )}

        {/* Cards Container Wrapper */}
        <div className="overflow-hidden">
          <div
            ref={containerRef}
            className="flex"
            style={{
              transform: "translateX(0)",
              width: showCarousel ? `${(cardsPerView + SLIDE_BY) * 100 / cardsPerView}%` : '100%'
            }}
          >
            {getVisibleCards().map(({ card, dataIndex }, idx) => (
              <div
                key={`card-${currentIndex}-${idx}`}
                style={{
                  width: showCarousel ? `${100 / (cardsPerView + SLIDE_BY)}%` : `${100 / Math.min(cardsPerView, data.length)}%`
                }}
                className="px-2"
              >
                <div className="relative overflow-hidden rounded-lg shadow-md group h-full">
                  <div 
                    className="relative w-full h-64 cursor-pointer"
                    onClick={() => setActive(dataIndex)}
                  >
                    <Image
                      src={card.imgUrl}
                      alt={card.content.slice(0, 50)}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute inset-0 bg-black/80 text-white p-4 transform duration-300 translate-y-full group-hover:translate-y-0 overflow-y-auto pointer-events-none">
                    <p className="text-sm">{card.content}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={(e) => {
            setActive(null);
            e.stopPropagation();
          }}
        >
          <div className="relative w-full max-w-2xl" onClick={(e) => e.stopPropagation()}>
            {/* Close */}
            <button
              onClick={() => setActive(null)}
              className="absolute -top-10 right-0 text-white/70 hover:text-white transition-colors"
            >
              ×
            </button>

            {/* Image */}
            <div className="relative w-full aspect-video overflow-hidden rounded-t-lg bg-gray-900">
              <Image
                src={activeItem.imgUrl}
                alt={activeItem.content.slice(0, 50)}
                fill
                className="object-contain"
              />
            </div>

            {/* Caption */}
            <div className="bg-white rounded-b-lg px-6 py-4">
              <p className="font-medium text-ink text-sm mb-1">{activeItem.content}</p>
              {activeItem.caption && (
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {activeItem.caption}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Card