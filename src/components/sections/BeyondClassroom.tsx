'use client'

import Image from 'next/image'
import { experientialFeatures, experientialStats } from '@/lib/constants'
import { getImageMeta } from '@/lib/image-manifest'

interface BeyondClassroomProps {
  onOpenModal: () => void
}

const HACK_1 = '/images/skips/custom/assets/Images/HACKATHONE-1.webp'
const HACK_2 = '/images/skips/custom/assets/Images/HACKATHONE-2.webp'
const CIRCLE_BADGE = '/images/skips/custom/assets/Images/explore-more-circle-1.webp'

export function BeyondClassroom({ onOpenModal }: BeyondClassroomProps) {
  const hack1Meta = getImageMeta(HACK_1)
  const hack2Meta = getImageMeta(HACK_2)
  const circleMeta = getImageMeta(CIRCLE_BADGE)

  return (
    <section className="section-defer py-16 md:py-24 bg-[#f8fafc]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left: Images & Badges */}
          <div className="lg:col-span-6 space-y-6">
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-xl border border-gray-100">
                <Image
                  src={HACK_1}
                  alt="SKIPS Hackathon"
                  width={hack1Meta.width}
                  height={hack1Meta.height}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  quality={85}
                  className="w-full h-auto object-cover"
                  decoding="async"
                />
              </div>

              {/* Floating Explore Circle */}
              <div className="absolute -bottom-6 -left-4 sm:-bottom-8 sm:-left-6 w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden shadow-xl animate-spin-slow">
                <Image
                  src={CIRCLE_BADGE}
                  alt="Explore More"
                  width={circleMeta.width}
                  height={circleMeta.height}
                  sizes="112px"
                  quality={85}
                  className="w-full h-full object-cover"
                  decoding="async"
                />
              </div>
            </div>

            <div className="relative pt-4">
              <div className="rounded-3xl overflow-hidden shadow-xl border border-gray-100">
                <Image
                  src={HACK_2}
                  alt="Hackathon Coding"
                  width={hack2Meta.width}
                  height={hack2Meta.height}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  quality={85}
                  className="w-full h-auto object-cover"
                  decoding="async"
                />
              </div>

              {/* 160+ Case Studies Badge */}
              <div className="absolute -top-3 -right-3 sm:-top-5 sm:-right-5 bg-white rounded-2xl shadow-xl p-4 sm:p-5 border border-gray-100 flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#004d6d]/10 flex items-center justify-center text-xl font-bold text-[#004d6d]">
                  📊
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-[#004d6d]">160+</div>
                  <div className="text-xs font-semibold text-gray-500">Case Studies</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="lg:col-span-6">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#004d6d] leading-tight mb-6">
              Beyond the Classroom: Experiential Learning at SKIPS
            </h2>
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-8">
              An immersive learning approach combining hands-on projects, industry exposure, and innovation-driven experiences to prepare students for real-world tech careers.
            </p>

            {/* List tags */}
            <div className="flex flex-wrap gap-3 mb-8">
              {experientialFeatures.map((item, index) => (
                <span
                  key={index}
                  className="px-5 py-2 rounded-full bg-[#004d6d]/10 text-[#004d6d] text-sm font-bold tracking-wide"
                >
                  ✓ {item}
                </span>
              ))}
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-4 mb-10">
              <button
                onClick={onOpenModal}
                className="px-7 py-3 rounded-lg text-sm font-bold text-white bg-[#004d6d] hover:bg-[#00397A] shadow-md transition-all"
              >
                Apply now
              </button>
              <button
                onClick={onOpenModal}
                className="px-7 py-3 rounded-lg text-sm font-bold text-[#004d6d] bg-white border border-[#004d6d] hover:bg-[#004d6d]/5 shadow-sm transition-all"
              >
                Brochure
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 p-6 rounded-2xl bg-white border border-gray-100 shadow-sm">
              {experientialStats.map((stat, index) => (
                <div key={index} className="space-y-1">
                  <div className="text-3xl sm:text-4xl font-extrabold text-[#004d6d]">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-gray-600">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
