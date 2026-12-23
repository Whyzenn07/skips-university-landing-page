'use client'

import { getImageProps } from 'next/image'
import { whyThisCourseImages } from '@/lib/constants'
import { getImageMeta } from '@/lib/image-manifest'

interface WhyThisCourseProps {
  onOpenModal: () => void
}

function CourseCardImage({
  desktop,
  mobile,
  alt,
}: {
  desktop: string
  mobile: string
  alt: string
}) {
  const desktopMeta = getImageMeta(desktop)
  const mobileMeta = getImageMeta(mobile)
  const common = { alt, sizes: '(max-width: 768px) 100vw, 50vw', quality: 85 }

  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({ ...common, src: desktop, width: desktopMeta.width, height: desktopMeta.height })

  const {
    props: { srcSet: mobileSrcSet, ...rest },
  } = getImageProps({ ...common, src: mobile, width: mobileMeta.width, height: mobileMeta.height })

  return (
    <picture>
      <source media="(max-width: 767px)" srcSet={mobileSrcSet} />
      <source media="(min-width: 768px)" srcSet={desktopSrcSet} />
      <img
        {...rest}
        alt={alt}
        className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-500"
        loading="lazy"
        decoding="async"
      />
    </picture>
  )
}

export function WhyThisCourse({ onOpenModal }: WhyThisCourseProps) {
  return (
    <section className="section-defer py-16 md:py-24 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header with Title & CTA Buttons */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 p-6 sm:p-8 rounded-2xl bg-[#f8fafc] border border-gray-100 shadow-sm mb-10">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#004d6d]">
              Choosing B. Tech. in CS & IT - A Smart Career Move
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenModal}
              className="px-6 py-3 rounded-lg text-sm font-bold text-white bg-[#004d6d] hover:bg-[#00397A] shadow-md transition-all"
            >
              Apply now
            </button>
            <button
              onClick={onOpenModal}
              className="px-6 py-3 rounded-lg text-sm font-bold text-[#004d6d] bg-white border border-[#004d6d] hover:bg-[#004d6d]/5 shadow-sm transition-all"
            >
              Brochure
            </button>
          </div>
        </div>

        {/* 4 Feature Images Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {whyThisCourseImages.map((img, index) => (
            <div key={index} className="rounded-2xl overflow-hidden shadow-md border border-gray-100 group">
              <CourseCardImage desktop={img.desktop} mobile={img.mobile} alt={img.alt} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
