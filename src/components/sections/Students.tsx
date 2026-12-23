'use client'

import { useState } from 'react'
import Image from 'next/image'
import { studentReviews } from '@/lib/constants'
import { getImageMeta } from '@/lib/image-manifest'

export function Students() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % studentReviews.length)
  }

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + studentReviews.length) % studentReviews.length)
  }

  return (
    <section id="student" className="section-defer py-16 md:py-24 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#004d6d]">
              SKIPS Student Stories
            </h2>
            <p className="text-sm sm:text-base text-gray-500 mt-2">
              Hear directly from our students on their transformative journey at SKIPS.
            </p>
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center gap-2">
            <button
              onClick={prevReview}
              className="w-10 h-10 rounded-full border border-gray-300 hover:border-[#004d6d] hover:bg-[#004d6d] hover:text-white flex items-center justify-center text-gray-700 transition-colors"
              aria-label="Previous student review"
            >
              ←
            </button>
            <button
              onClick={nextReview}
              className="w-10 h-10 rounded-full border border-gray-300 hover:border-[#004d6d] hover:bg-[#004d6d] hover:text-white flex items-center justify-center text-gray-700 transition-colors"
              aria-label="Next student review"
            >
              →
            </button>
          </div>
        </div>

        {/* Reviews Carousel Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {studentReviews.map((review, index) => {
            const meta = getImageMeta(review.image)
            return (
              <div
                key={index}
                className={`rounded-2xl overflow-hidden shadow-lg border border-gray-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${
                  index === currentIndex ? 'ring-2 ring-[#004d6d]' : ''
                }`}
              >
                <Image
                  src={review.image}
                  alt={review.alt}
                  width={meta.width}
                  height={meta.height}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  quality={85}
                  className="w-full h-auto object-cover"
                  decoding="async"
                />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
