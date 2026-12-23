'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { universityStats, videoReels } from '@/lib/constants'
import { getImageMeta } from '@/lib/image-manifest'

interface NumbersSectionProps {
  onOpenModal: () => void
}

const THUMB_1 = '/images/skips/images/skips_hackathon.webp'
const THUMB_2 = '/images/skips/images/skips_campus_to_corporate.webp'

export function NumbersSection({ onOpenModal }: NumbersSectionProps) {
  const [activeVideo, setActiveVideo] = useState<string | null>(null)
  const thumb1Meta = getImageMeta(THUMB_1)
  const thumb2Meta = getImageMeta(THUMB_2)

  useEffect(() => {
    if (!activeVideo) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveVideo(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeVideo])

  const openVideo = (url: string) => setActiveVideo(url)
  const handleKeyActivate = (e: React.KeyboardEvent, url: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      openVideo(url)
    }
  }

  return (
    <>
      <section className="section-defer py-16 md:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#004d6d] mb-12">
            Numbers That Define SKIPS
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 items-center">
            {/* Video Thumbnail 1 */}
            <div className="lg:col-span-4">
              <div
                role="button"
                tabIndex={0}
                aria-label="Play SKIPS Hackathon video"
                onClick={() => openVideo(videoReels[0].videoUrl)}
                onKeyDown={(e) => handleKeyActivate(e, videoReels[0].videoUrl)}
                className="rounded-2xl overflow-hidden shadow-lg border border-gray-100 relative group cursor-pointer focus:outline-none focus:ring-4 focus:ring-[#004d6d]/30"
              >
                <Image
                  src={THUMB_1}
                  alt="SKIPS Hackathon"
                  width={thumb1Meta.width}
                  height={thumb1Meta.height}
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  quality={85}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 flex items-center justify-center transition-colors pointer-events-none">
                  <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center text-[#004d6d] text-xl shadow-lg pl-1 group-hover:scale-110 transition-transform">
                    ▶
                  </div>
                </div>
              </div>
            </div>

            {/* Video Thumbnail 2 */}
            <div className="lg:col-span-4">
              <div
                role="button"
                tabIndex={0}
                aria-label="Play Campus to Corporate video"
                onClick={() => openVideo(videoReels[2].videoUrl)}
                onKeyDown={(e) => handleKeyActivate(e, videoReels[2].videoUrl)}
                className="rounded-2xl overflow-hidden shadow-lg border border-gray-100 relative group cursor-pointer focus:outline-none focus:ring-4 focus:ring-[#004d6d]/30"
              >
                <Image
                  src={THUMB_2}
                  alt="Campus to Corporate"
                  width={thumb2Meta.width}
                  height={thumb2Meta.height}
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  quality={85}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 flex items-center justify-center transition-colors pointer-events-none">
                  <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center text-[#004d6d] text-xl shadow-lg pl-1 group-hover:scale-110 transition-transform">
                    ▶
                  </div>
                </div>
              </div>
            </div>

            {/* Stats List Right */}
            <div className="lg:col-span-4 space-y-6">
              <p className="text-sm text-gray-600 leading-relaxed mb-6">
                We help businesses leverage cutting-edge technology to drive growth, streamline operations, and enhance tailored solutions designed to solve complex challenges.
              </p>

              <div className="space-y-4">
                {universityStats.map((item, index) => (
                  <div key={index} className="flex items-baseline gap-4 pb-3 border-b border-gray-100">
                    <div className="text-3xl font-extrabold text-[#004d6d] min-w-[115px] sm:min-w-[125px] shrink-0">
                      {item.value}{item.suffix}
                    </div>
                    <div className="text-xs sm:text-sm font-medium text-gray-700">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={onOpenModal}
                  className="px-6 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider text-white bg-[#004d6d] hover:bg-[#00397A] shadow-md transition-all"
                >
                  Apply now
                </button>
                <button
                  onClick={onOpenModal}
                  className="px-6 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider text-[#004d6d] bg-white border border-[#004d6d] hover:bg-[#004d6d]/5 shadow-sm transition-all"
                >
                  Brochure
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Popup Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-black rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveVideo(null)}
              aria-label="Close video modal"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 text-white flex items-center justify-center text-xl font-bold transition-colors"
            >
              ✕
            </button>
            <div className="aspect-video w-full">
              <video
                src={activeVideo}
                controls
                autoPlay
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  )
}
