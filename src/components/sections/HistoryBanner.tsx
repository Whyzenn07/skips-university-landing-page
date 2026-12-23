'use client'

import { getImageProps } from 'next/image'
import { getImageMeta } from '@/lib/image-manifest'

const DESKTOP_IMG = '/images/skips/custom/assets/Images/history.webp'
const MOBILE_IMG = '/images/skips/custom/assets/Images/history-mobile.webp'

export function HistoryBanner() {
  const desktopMeta = getImageMeta(DESKTOP_IMG)
  const mobileMeta = getImageMeta(MOBILE_IMG)
  const common = {
    alt: 'Journey of SKIPS from School to University',
    sizes: '100vw',
    quality: 85,
  }

  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({ ...common, src: DESKTOP_IMG, width: desktopMeta.width, height: desktopMeta.height })

  const {
    props: { srcSet: mobileSrcSet, ...rest },
  } = getImageProps({ ...common, src: MOBILE_IMG, width: mobileMeta.width, height: mobileMeta.height })

  return (
    <section id="history" className="section-defer py-16 md:py-24 bg-[#f8fafc]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#004d6d] mb-8">
          Journey of SKIPS from School to University
        </h2>

        <div className="rounded-3xl overflow-hidden shadow-xl border border-gray-200">
          <picture>
            <source media="(max-width: 767px)" srcSet={mobileSrcSet} />
            <source media="(min-width: 768px)" srcSet={desktopSrcSet} />
            <img
              {...rest}
              alt="Journey of SKIPS from School to University"
              className="w-full h-auto object-cover"
              loading="lazy"
              decoding="async"
            />
          </picture>
        </div>
      </div>
    </section>
  )
}
