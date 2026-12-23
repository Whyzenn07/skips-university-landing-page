'use client'

import { useEffect, useRef, useState } from 'react'
import { getImageProps } from 'next/image'
import { heroSlides } from '@/lib/constants'
import { getImageMeta } from '@/lib/image-manifest'

interface HeroProps {
  onOpenModal: () => void
}

function HeroSlideImage({
  desktop,
  mobile,
  alt,
  isFirst,
}: {
  desktop: string
  mobile: string
  alt: string
  isFirst: boolean
}) {
  const desktopMeta = getImageMeta(desktop)
  const mobileMeta = getImageMeta(mobile)

  const common = {
    alt,
    sizes: '100vw',
    quality: 85,
  }

  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({
    ...common,
    src: desktop,
    width: desktopMeta.width,
    height: desktopMeta.height,
  })

  const {
    props: { srcSet: mobileSrcSet, ...rest },
  } = getImageProps({
    ...common,
    src: mobile,
    width: mobileMeta.width,
    height: mobileMeta.height,
  })

  return (
    <picture className="block w-full h-full">
      <source media="(max-width: 767px)" srcSet={mobileSrcSet} />
      <source media="(min-width: 768px)" srcSet={desktopSrcSet} />
      <img
        {...rest}
        alt={alt}
        className="w-full h-full object-cover"
        loading={isFirst ? 'eager' : 'lazy'}
        decoding={isFirst ? 'sync' : 'async'}
        fetchPriority={isFirst ? 'high' : 'low'}
      />
    </picture>
  )
}

export function Hero({ onOpenModal: _onOpenModal }: HeroProps) {
  void _onOpenModal
  const sectionRef = useRef<HTMLElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(true)
  const [isTabActive, setIsTabActive] = useState(true)
  const [resetTick, setResetTick] = useState(0)

  const total = heroSlides.length
  const prevIndex = (activeIndex - 1 + total) % total
  const nextIndex = (activeIndex + 1) % total

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % total)
    setResetTick((t) => t + 1)
  }

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total)
    setResetTick((t) => t + 1)
  }

  const goToSlide = (index: number) => {
    setActiveIndex(index)
    setResetTick((t) => t + 1)
  }

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handleVisibility = () => {
      setIsTabActive(document.visibilityState === 'visible')
    }
    document.addEventListener('visibilitychange', handleVisibility)
    return () => document.removeEventListener('visibilitychange', handleVisibility)
  }, [])

  useEffect(() => {
    if (!isVisible || !isTabActive) return
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total)
    }, 4500)
    return () => clearInterval(timer)
  }, [isVisible, isTabActive, resetTick, total])

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-black"
      aria-label="Hero Slider"
    >
      {/* Slider Carousel Container */}
      <div className="relative w-full aspect-[4/5] md:aspect-[1920/770]">
        {heroSlides.map((slide, index) => {
          const isActive = index === activeIndex
          const shouldRender =
            index === activeIndex || index === prevIndex || index === nextIndex
          if (!shouldRender) return null

          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
              aria-hidden={!isActive}
            >
              <HeroSlideImage
                desktop={slide.desktop}
                mobile={slide.mobile}
                alt={slide.alt}
                isFirst={index === 0}
              />
            </div>
          )
        })}

        {/* Prev / Next Arrows */}
        <button
          type="button"
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/40 hover:bg-black/70 text-white flex items-center justify-center backdrop-blur-sm transition-all"
          aria-label="Previous slide"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          type="button"
          onClick={nextSlide}
          className="absolute right-4 md:right-14 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/40 hover:bg-black/70 text-white flex items-center justify-center backdrop-blur-sm transition-all"
          aria-label="Next slide"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Pagination Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => goToSlide(index)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                index === activeIndex ? 'w-8 bg-[#004d6d]' : 'w-2.5 bg-white/70 hover:bg-white'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
