'use client'

import Image from 'next/image'
import { services } from '@/lib/constants'
import { getImageMeta } from '@/lib/image-manifest'

export function Services() {
  return (
    <section className="section-defer py-16 md:py-24 bg-[#f8fafc]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#004d6d] mb-12">
          The Advantage of Choosing SKIPS University
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const imgMeta = getImageMeta(service.image)
            const iconMeta = getImageMeta(service.icon)
            return (
              <div
                key={index}
                className="bg-white rounded-3xl overflow-hidden shadow-md border border-gray-100 flex flex-col group hover:shadow-xl transition-all duration-300"
              >
                {/* Image banner */}
                <div className="h-52 sm:h-60 overflow-hidden relative">
                  <Image
                    src={service.image}
                    alt={service.title}
                    width={imgMeta.width}
                    height={imgMeta.height}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    quality={85}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    decoding="async"
                  />
                </div>

                {/* Content body */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-[#004d6d] transition-colors">
                      {service.title}
                    </h3>
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-[#004d6d]/10 flex items-center justify-center shrink-0 p-2">
                        <Image
                          src={service.icon}
                          alt=""
                          width={iconMeta.width}
                          height={iconMeta.height}
                          sizes="48px"
                          quality={85}
                          className="w-full h-full object-contain"
                          decoding="async"
                        />
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
