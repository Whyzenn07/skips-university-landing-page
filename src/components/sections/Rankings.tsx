'use client'

import Image from 'next/image'
import { awards } from '@/lib/constants'
import { getImageMeta } from '@/lib/image-manifest'

export function Rankings() {
  return (
    <section className="section-defer py-16 md:py-24 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="p-8 sm:p-12 rounded-3xl bg-[#f8fafc] border border-gray-200 shadow-sm">
          <div className="max-w-3xl mb-8">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#004d6d] mb-4">
              Recognised for its Excellence in Career-Focused Learning
            </h2>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              Our commitment to quality teaching and strong placements is consistently recognised by reputed institutional bodies.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4 sm:gap-6">
            {awards.map((award, index) => {
              const meta = getImageMeta(award)
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-gray-100 flex items-center justify-center h-24 sm:h-28 hover:shadow-md transition-shadow"
                >
                  <Image
                    src={award}
                    alt={`Award & Recognition ${index + 1}`}
                    width={meta.width}
                    height={meta.height}
                    sizes="(max-width: 640px) 45vw, (max-width: 1024px) 22vw, 12vw"
                    quality={85}
                    className="max-h-full max-w-full object-contain"
                    decoding="async"
                  />
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
