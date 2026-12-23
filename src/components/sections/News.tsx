'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { newsItems } from '@/lib/constants'
import { getImageMeta } from '@/lib/image-manifest'

export function News() {
  const [activeNewsImage, setActiveNewsImage] = useState<{ image: string; source: string } | null>(null)

  useEffect(() => {
    if (!activeNewsImage) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveNewsImage(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeNewsImage])

  const activeMeta = activeNewsImage ? getImageMeta(activeNewsImage.image) : null

  return (
    <>
      <section className="section-defer py-16 md:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="mb-10 max-w-3xl">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#004d6d] mb-4">
              SKIPS in News
            </h2>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              Our initiatives, achievements, industry partnerships and student success stories continue to make headlines across media platforms.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {newsItems.map((item, index) => {
              const meta = getImageMeta(item.image)
              const isClipping = item.url === '#'
              return (
                <div
                  key={index}
                  className="bg-[#f8fafc] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-gray-100 p-3 flex flex-col justify-between group transition-all duration-300"
                >
                  <div
                    className={`aspect-[4/3] rounded-xl overflow-hidden mb-3 bg-white ${
                      isClipping ? 'cursor-pointer' : ''
                    }`}
                    onClick={
                      isClipping
                        ? () => setActiveNewsImage({ image: item.image, source: item.source })
                        : undefined
                    }
                  >
                    <Image
                      src={item.image}
                      alt={item.source}
                      width={meta.width}
                      height={meta.height}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 16vw"
                      quality={85}
                      className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-300"
                      decoding="async"
                    />
                  </div>

                  <div className="text-center pt-2 border-t border-gray-200">
                    {isClipping ? (
                      <button
                        type="button"
                        onClick={() => setActiveNewsImage({ image: item.image, source: item.source })}
                        className="text-xs sm:text-sm font-bold text-[#004d6d] hover:text-[#00397A] hover:underline"
                      >
                        {item.source} (Preview)
                      </button>
                    ) : (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs sm:text-sm font-bold text-[#004d6d] hover:text-[#00397A] hover:underline"
                      >
                        {item.source} ↗
                      </a>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {activeNewsImage && activeMeta && (
        <div
          className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setActiveNewsImage(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl p-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveNewsImage(null)}
              aria-label="Close news preview"
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center font-bold"
            >
              ✕
            </button>
            <Image
              src={activeNewsImage.image}
              alt={activeNewsImage.source}
              width={activeMeta.width}
              height={activeMeta.height}
              sizes="(max-width: 768px) 95vw, 768px"
              quality={85}
              className="w-full max-h-[75vh] object-contain rounded-xl"
            />
            <div className="p-4">
              <h3 className="font-bold text-base text-gray-900">{activeNewsImage.source}</h3>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
