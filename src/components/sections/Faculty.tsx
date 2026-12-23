'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import Image from 'next/image'
import { facultyData } from '@/lib/constants'
import { getImageMeta } from '@/lib/image-manifest'

export function Faculty() {
  const [activeFacultyIndex, setActiveFacultyIndex] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const rotationRef = useRef(0)
  const activeIndexRef = useRef(0)
  const isDraggingRef = useRef(false)
  const isHoveredRef = useRef(false)
  const isVisibleRef = useRef(false)
  const startXRef = useRef(0)
  const startRotationRef = useRef(0)
  const snapTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const facultyCount = facultyData.length
  const angleStep = 360 / facultyCount
  const radius = 420 // Optimized radius for 11 cards

  const applyTransform = useCallback(
    (deg: number, withTransition = false) => {
      rotationRef.current = deg
      const ring = ringRef.current
      if (ring) {
        if (withTransition) {
          ring.style.transition = 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
          if (snapTimeoutRef.current) clearTimeout(snapTimeoutRef.current)
          snapTimeoutRef.current = setTimeout(() => {
            if (ringRef.current) {
              ringRef.current.style.transition = 'none'
            }
          }, 420)
        } else {
          ring.style.transition = 'none'
        }
        ring.style.transform = `rotateY(${deg}deg)`
      }

      const normalized = ((-deg % 360) + 360) % 360
      const nextActive = Math.round(normalized / angleStep) % facultyCount
      if (nextActive !== activeIndexRef.current) {
        activeIndexRef.current = nextActive
        setActiveFacultyIndex(nextActive)
      }
    },
    [angleStep, facultyCount]
  )

  // Observe section visibility so rAF only runs when in viewport
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting
      },
      { threshold: 0.05 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Smooth Auto-Rotate with direct DOM transform mutation (0 React re-renders/frame)
  useEffect(() => {
    let animationFrameId: number
    let lastTime = performance.now()
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const autoSpin = (time: number) => {
      const delta = Math.min((time - lastTime) / 1000, 0.1)
      lastTime = time

      if (
        !prefersReduced &&
        isVisibleRef.current &&
        !isDraggingRef.current &&
        !isHoveredRef.current &&
        !snapTimeoutRef.current
      ) {
        applyTransform((rotationRef.current - delta * 4.5) % 360, false)
      }
      animationFrameId = requestAnimationFrame(autoSpin)
    }

    animationFrameId = requestAnimationFrame(autoSpin)
    return () => {
      cancelAnimationFrame(animationFrameId)
      if (snapTimeoutRef.current) clearTimeout(snapTimeoutRef.current)
    }
  }, [applyTransform])

  // Clear snap flag after transition finishes
  const triggerSnap = useCallback(
    (deg: number) => {
      rotationRef.current = deg
      const ring = ringRef.current
      if (ring) {
        ring.style.transition = 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
        ring.style.transform = `rotateY(${deg}deg)`
      }
      const normalized = ((-deg % 360) + 360) % 360
      const nextActive = Math.round(normalized / angleStep) % facultyCount
      if (nextActive !== activeIndexRef.current) {
        activeIndexRef.current = nextActive
        setActiveFacultyIndex(nextActive)
      }
      if (snapTimeoutRef.current) clearTimeout(snapTimeoutRef.current)
      snapTimeoutRef.current = setTimeout(() => {
        snapTimeoutRef.current = null
        if (ringRef.current) {
          ringRef.current.style.transition = 'none'
        }
      }, 420)
    },
    [angleStep, facultyCount]
  )

  const handleMouseDown = (e: React.MouseEvent) => {
    isDraggingRef.current = true
    startXRef.current = e.clientX
    startRotationRef.current = rotationRef.current
    if (ringRef.current) {
      ringRef.current.style.transition = 'none'
    }
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    isDraggingRef.current = true
    startXRef.current = e.touches[0].clientX
    startRotationRef.current = rotationRef.current
    if (ringRef.current) {
      ringRef.current.style.transition = 'none'
    }
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDraggingRef.current) return
    const deltaX = e.touches[0].clientX - startXRef.current
    applyTransform(startRotationRef.current + deltaX * 0.35, false)
  }

  const handleTouchEnd = () => {
    isDraggingRef.current = false
  }

  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (!isDraggingRef.current) return
      const deltaX = e.clientX - startXRef.current
      applyTransform(startRotationRef.current + deltaX * 0.35, false)
    }
    const handleGlobalMouseUp = () => {
      isDraggingRef.current = false
    }

    window.addEventListener('mousemove', handleGlobalMouseMove)
    window.addEventListener('mouseup', handleGlobalMouseUp)
    return () => {
      window.removeEventListener('mousemove', handleGlobalMouseMove)
      window.removeEventListener('mouseup', handleGlobalMouseUp)
    }
  }, [applyTransform])

  const handlePrev = useCallback(() => {
    triggerSnap(rotationRef.current + angleStep)
  }, [angleStep, triggerSnap])

  const handleNext = useCallback(() => {
    triggerSnap(rotationRef.current - angleStep)
  }, [angleStep, triggerSnap])

  const rotateToCard = (index: number) => {
    triggerSnap(-index * angleStep)
  }

  return (
    <section
      ref={sectionRef}
      id="faculty"
      className="section-defer py-16 md:py-28 bg-[#f8fafc] overflow-hidden select-none"
      style={{ contain: 'layout style' }}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#004d6d]/10 text-[#004d6d] text-xs font-bold uppercase tracking-wider mb-3">
            Academic Mentors & Leaders
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#004d6d] mb-4 tracking-tight">
            Expert Faculty Shaping Future Leaders
          </h2>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            Faculty at SKIPS brings together academic excellence and real industry experience, ensuring students receive the right guidance, practical insights, and personalised support throughout their B.Tech journey.
          </p>
        </div>

        {/* 3D 360 Ring Slider (Desktop/Tablet) */}
        <div
          className="hidden md:block"
          onMouseEnter={() => {
            isHoveredRef.current = true
          }}
          onMouseLeave={() => {
            isHoveredRef.current = false
          }}
        >
          <div className="relative h-[560px] select-none">
            {/* Navigation Arrows (outside 3D perspective stage so cards never intercept clicks) */}
            <div className="pointer-events-none absolute inset-y-0 left-4 right-4 flex items-center justify-between z-50">
              <button
                onClick={handlePrev}
                type="button"
                className="pointer-events-auto w-12 h-12 rounded-full bg-white shadow-xl border border-gray-200 text-[#004d6d] hover:bg-[#004d6d] hover:text-white flex items-center justify-center text-xl font-bold transition-all hover:scale-105"
                aria-label="Previous faculty"
              >
                ‹
              </button>
              <button
                onClick={handleNext}
                type="button"
                className="pointer-events-auto w-12 h-12 rounded-full bg-white shadow-xl border border-gray-200 text-[#004d6d] hover:bg-[#004d6d] hover:text-white flex items-center justify-center text-xl font-bold transition-all hover:scale-105"
                aria-label="Next faculty"
              >
                ›
              </button>
            </div>

            {/* Isolated 3D Perspective Stage */}
            <div
              className="relative w-full h-full"
              style={{
                isolation: 'isolate',
                perspective: '1300px',
                perspectiveOrigin: '50% 45%',
              }}
            >
              {/* 3D Rotating Ring Cylinder */}
              <div
                ref={ringRef}
                className="relative w-full h-full cursor-grab active:cursor-grabbing flex items-center justify-center"
                style={{
                  transformStyle: 'preserve-3d',
                  transform: 'rotateY(0deg)',
                  willChange: 'transform',
                }}
                onMouseDown={handleMouseDown}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
              >
            {facultyData.map((faculty, index) => {
              const cardAngle = index * angleStep
              const isActive = index === activeFacultyIndex
              const imgMeta = getImageMeta(faculty.image)
              const yearsMeta = getImageMeta(faculty.years)

              return (
                <div
                  key={index}
                  onClick={() => rotateToCard(index)}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-transform"
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: `rotateY(${cardAngle}deg) translateZ(${radius}px)`,
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                  }}
                >
                  <div
                    className={`relative w-60 h-[330px] bg-white rounded-2xl shadow-xl overflow-hidden border p-3 flex flex-col items-center transition-all duration-300 ${
                      isActive
                        ? 'border-[#004d6d] ring-4 ring-[#004d6d]/20 scale-105 shadow-2xl'
                        : 'border-gray-100 hover:border-gray-300'
                    }`}
                  >
                    <div className="relative w-full h-52 rounded-xl overflow-hidden bg-gray-100">
                      <Image
                        src={faculty.image}
                        alt={faculty.name}
                        width={imgMeta.width}
                        height={imgMeta.height}
                        sizes="240px"
                        quality={80}
                        className="w-full h-full object-cover select-none pointer-events-none"
                        draggable={false}
                        decoding="async"
                      />
                    </div>

                    {/* Years Experience Badge */}
                    <div className="absolute top-2 right-2 w-16 h-16 pointer-events-none drop-shadow-md z-10">
                      <Image
                        src={faculty.years}
                        alt="Years badge"
                        width={yearsMeta.width}
                        height={yearsMeta.height}
                        sizes="64px"
                        quality={80}
                        className="w-full h-full object-contain select-none pointer-events-none"
                        draggable={false}
                        decoding="async"
                      />
                    </div>

                    <div className="mt-3 text-center px-2 w-full">
                      <h4 className="text-sm font-bold text-[#004d6d] truncate">
                        {faculty.name}
                      </h4>
                      <p className="text-xs font-semibold text-gray-500 mt-0.5">
                        {faculty.role}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
              </div>
            </div>
          </div>

          <div className="mt-10 flex justify-center relative z-10">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-gray-500 bg-white/90 px-4 py-1.5 rounded-full shadow-xs border border-gray-200">
              <span>↔ Drag or swipe horizontally to explore faculty members</span>
            </div>
          </div>
        </div>

        {/* Mobile Grid Layout (Mobile) */}
        <div className="md:hidden grid grid-cols-2 sm:grid-cols-3 gap-4">
          {facultyData.map((faculty, index) => {
            const imgMeta = getImageMeta(faculty.image)
            const yearsMeta = getImageMeta(faculty.years)
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-3 shadow-md border border-gray-100 flex flex-col items-center relative hover:shadow-lg transition-shadow"
              >
                <div className="w-full aspect-square rounded-xl overflow-hidden mb-2 bg-gray-100">
                  <Image
                    src={faculty.image}
                    alt={faculty.name}
                    width={imgMeta.width}
                    height={imgMeta.height}
                    sizes="(max-width: 640px) 45vw, 30vw"
                    quality={80}
                    className="w-full h-full object-cover"
                    decoding="async"
                  />
                </div>
                <div className="absolute top-2 right-2 w-12 h-12 pointer-events-none">
                  <Image
                    src={faculty.years}
                    alt="Years"
                    width={yearsMeta.width}
                    height={yearsMeta.height}
                    sizes="48px"
                    quality={80}
                    className="w-full h-full object-contain"
                    decoding="async"
                  />
                </div>
                <h4 className="text-xs font-bold text-gray-900 text-center truncate w-full">{faculty.name}</h4>
                <p className="text-[11px] text-gray-500 text-center">{faculty.role}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
