'use client'

import { getImageProps } from 'next/image'
import { getImageMeta } from '@/lib/image-manifest'

interface AdmissionBannerProps {
  onOpenModal: () => void
}

const DESKTOP_IMG = '/images/skips/custom/assets/Images/banner-addm.webp'
const MOBILE_IMG = '/images/skips/custom/assets/Images/add-mobile-crop.webp'

export function AdmissionBanner({ onOpenModal }: AdmissionBannerProps) {
  const desktopMeta = getImageMeta(DESKTOP_IMG)
  const mobileMeta = getImageMeta(MOBILE_IMG)
  const common = {
    alt: 'SKIPS Admissions Open 2026',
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
    <section className="section-defer py-10 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div
          onClick={onOpenModal}
          className="rounded-3xl overflow-hidden shadow-xl border border-gray-100 cursor-pointer relative group"
        >
          <picture className="block w-full">
            <source media="(max-width: 639px)" srcSet={mobileSrcSet} />
            <source media="(min-width: 640px)" srcSet={desktopSrcSet} />
            <img
              {...rest}
              alt="SKIPS Admissions Open 2026"
              className="w-full h-auto object-cover group-hover:scale-[1.01] transition-transform duration-500"
              loading="lazy"
              decoding="async"
            />
          </picture>
        </div>
      </div>
    </section>
  )
}
