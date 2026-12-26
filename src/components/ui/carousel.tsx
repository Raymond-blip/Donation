'use client'

import { Children, useCallback, useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

type PerView = { base?: number; md?: number; lg?: number }

type CarouselProps = {
  children: React.ReactNode
  /** How many slides are visible at each breakpoint. */
  perView?: PerView
  autoPlay?: boolean
  /** Auto-advance delay in ms. */
  interval?: number
  showArrows?: boolean
  showDots?: boolean
  ariaLabel?: string
  className?: string
  /** Extra classes for each slide wrapper (e.g. "px-3" for gaps). */
  itemClassName?: string
}

/**
 * Minimal, dependency-free carousel. Slides move with a horizontal translate
 * transition; off-screen slides are clipped. Auto-advances (pauses on hover or
 * focus) and supports arrows + dots.
 */
export default function Carousel({
  children,
  perView = { base: 1, md: 2, lg: 3 },
  autoPlay = true,
  interval = 5000,
  showArrows = true,
  showDots = true,
  ariaLabel = 'Carousel',
  className,
  itemClassName,
}: CarouselProps) {
  const items = Children.toArray(children)
  const count = items.length
  const { base = 1, md, lg } = perView

  const [view, setView] = useState(base)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  // Responsive slides-per-view.
  useEffect(() => {
    const compute = () => {
      const w = window.innerWidth
      if (lg && w >= 1024) setView(lg)
      else if (md && w >= 768) setView(md)
      else setView(base)
    }
    compute()
    window.addEventListener('resize', compute)
    return () => window.removeEventListener('resize', compute)
  }, [base, md, lg])

  const maxIndex = Math.max(0, count - view)

  // Keep the index in range when the viewport (and thus maxIndex) changes.
  useEffect(() => {
    setIndex((i) => Math.min(i, maxIndex))
  }, [maxIndex])

  const goTo = useCallback(
    (i: number) => setIndex(Math.max(0, Math.min(i, maxIndex))),
    [maxIndex],
  )
  const next = useCallback(() => setIndex((i) => (i >= maxIndex ? 0 : i + 1)), [maxIndex])
  const prev = useCallback(() => setIndex((i) => (i <= 0 ? maxIndex : i - 1)), [maxIndex])

  // Auto-play.
  useEffect(() => {
    if (!autoPlay || paused || maxIndex === 0) return
    const id = setInterval(next, interval)
    return () => clearInterval(id)
  }, [autoPlay, paused, maxIndex, interval, next])

  if (count === 0) return null

  const step = 100 / view

  return (
    <div
      className={cn('relative', className)}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="overflow-hidden">
        <div
          className="flex items-stretch transition-transform duration-500 ease-out will-change-transform"
          style={{ transform: `translateX(-${index * step}%)` }}
        >
          {items.map((child, i) => (
            <div
              key={i}
              className={cn('shrink-0 grow-0', itemClassName)}
              style={{ flexBasis: `${step}%` }}
            >
              {child}
            </div>
          ))}
        </div>
      </div>

      {showArrows && maxIndex > 0 && (
        <>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous slide"
            className="absolute -left-2 sm:left-0 top-1/2 z-10 flex w-10 h-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#e2e8e4] bg-white/95 text-[#153D35] shadow-md transition hover:bg-white hover:scale-105 active:scale-95"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className="absolute -right-2 sm:right-0 top-1/2 z-10 flex w-10 h-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#e2e8e4] bg-white/95 text-[#153D35] shadow-md transition hover:bg-white hover:scale-105 active:scale-95"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

      {showDots && maxIndex > 0 && (
        <div className="mt-6 flex justify-center gap-2">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index}
              className={cn(
                'h-2 rounded-full transition-all duration-300',
                i === index ? 'w-6 bg-[#153D35]' : 'w-2 bg-[#153D35]/25 hover:bg-[#153D35]/50',
              )}
            />
          ))}
        </div>
      )}
    </div>
  )
}
