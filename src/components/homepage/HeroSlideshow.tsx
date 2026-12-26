'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ChevronLeft, ChevronRight, Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

type Slide = {
  image: string
  badge: string
  lead: string
  highlight: string
  tail: string
  subtitle: string
}

const SLIDES: Slide[] = [
  {
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1920&q=85',
    badge: '🌿 Making generosity easy since 2024',
    lead: 'Your generosity',
    highlight: 'transforms',
    tail: 'lives every day',
    subtitle:
      "Join thousands of donors supporting verified causes — from clean water and girls' education to maternal health. Give once or start a monthly donation in under 2 minutes.",
  },
  {
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1920&q=85',
    badge: '📚 Education changes everything',
    lead: 'Every child deserves',
    highlight: 'a future',
    tail: 'built on learning',
    subtitle:
      'Your gift keeps girls in school with scholarships, books and supplies. Just $25 a month funds a full term of education for a child who would otherwise be left behind.',
  },
  {
    image: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=1920&q=85',
    badge: '❤️ Healthier mothers, stronger families',
    lead: 'Safe births',
    highlight: 'save',
    tail: 'mothers and babies',
    subtitle:
      "Help equip rural clinics so every mother can deliver safely. Your donation provides prenatal care, trained midwives and life-saving equipment where it's needed most.",
  },
]

const TRUST = [
  '✓ Secure card payments',
  '✓ Cancel monthly donations anytime',
  '✓ Full financial transparency',
]

export default function HeroSlideshow() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const count = SLIDES.length

  const goTo = (i: number) => setIndex((i + count) % count)

  useEffect(() => {
    if (paused) return
    const id = setInterval(() => setIndex((i) => (i + 1) % count), 6500)
    return () => clearInterval(id)
  }, [paused, count])

  const slide = SLIDES[index]

  return (
    <section
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Featured highlights"
    >
      {/* Sliding background images */}
      <div
        className="absolute inset-0 flex transition-transform duration-700 ease-out will-change-transform"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {SLIDES.map((s, i) => (
          <div
            key={s.image}
            aria-hidden={i !== index}
            className="relative min-w-full bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url('${s.image}')` }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-[#0e2b25]/80 via-[#153D35]/70 to-[#153D35]/90" />
          </div>
        ))}
      </div>

      {/* Decorative circles */}
      <div className="pointer-events-none absolute right-20 top-20 h-96 w-96 rounded-full bg-[#B8DCC9]/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-20 left-20 h-64 w-64 rounded-full bg-white/5 blur-2xl" />

      {/* Sliding text content (re-animates on each change) */}
      <div className="relative z-10 mx-auto max-w-5xl px-4 pt-20 text-center sm:px-6">
        <div key={index} className="animate-hero-in">
          <Badge variant="sage" className="mb-6 px-4 py-1.5 text-sm">
            {slide.badge}
          </Badge>

          <h1 className="mb-6 text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            {slide.lead} <span className="text-[#B8DCC9]">{slide.highlight}</span>
            <br />
            {slide.tail}
          </h1>

          <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-white/80 sm:text-xl">
            {slide.subtitle}
          </p>

          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="/donate">
              <Button size="xl" className="w-full bg-white font-bold text-[#153D35] shadow-xl hover:bg-[#F8F8F4] sm:w-auto">
                <Heart className="h-5 w-5 fill-[#153D35]" />
                Donate Now
              </Button>
            </Link>
            <Link href="/campaigns">
              <Button size="xl" variant="outline" className="w-full border-white text-white hover:bg-white hover:text-[#153D35] sm:w-auto">
                Explore Causes
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </div>

          <div className="mt-14 flex flex-wrap justify-center gap-6">
            {TRUST.map((item) => (
              <span key={item} className="text-sm text-white/70">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Arrows */}
      <button
        type="button"
        onClick={() => goTo(index - 1)}
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-sm transition hover:scale-105 hover:bg-white/30 active:scale-95 md:left-8"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={() => goTo(index + 1)}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-sm transition hover:scale-105 hover:bg-white/30 active:scale-95 md:right-8"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-20 left-1/2 z-20 flex -translate-x-1/2 gap-2.5">
        {SLIDES.map((s, i) => (
          <button
            key={s.image}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index}
            className={cn(
              'h-2.5 rounded-full transition-all duration-300',
              i === index ? 'w-8 bg-white' : 'w-2.5 bg-white/40 hover:bg-white/70',
            )}
          />
        ))}
      </div>

      {/* Scroll indicator */}
      <div className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-white/40 pt-2">
          <div className="h-2.5 w-1 rounded-full bg-white/60" />
        </div>
      </div>
    </section>
  )
}
