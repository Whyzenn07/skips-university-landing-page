'use client'

import Image from 'next/image'
import { scrollingIcons } from '@/lib/constants'
import { getImageMeta } from '@/lib/image-manifest'

export function ScrollingTicker() {
  const duplicated = [...scrollingIcons, ...scrollingIcons]

  return (
    <div
      className="w-full bg-[#0a2336] py-6 overflow-hidden border-y border-white/10"
      style={{ contain: 'layout paint' }}
    >
      <div className="flex items-center gap-8 animate-marquee" style={{ width: 'max-content' }}>
        {duplicated.map((icon, index) => {
          const meta = getImageMeta(icon)
          return (
            <div key={index} className="flex-shrink-0 h-16 sm:h-20 px-4 flex items-center justify-center">
              <Image
                src={icon}
                alt="Feature icon"
                width={meta.width}
                height={meta.height}
                sizes="120px"
                quality={80}
                className="h-full w-auto object-contain"
                decoding="async"
              />
            </div>
          )
        })}
      </div>
    </div>
  )
}
