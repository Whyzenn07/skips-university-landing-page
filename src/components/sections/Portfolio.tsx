'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { videoReels, galleryCategories, galleryItemsList } from '@/lib/constants'
import { getImageMeta } from '@/lib/image-manifest'

export function Portfolio() {
  const [activeTab, setActiveTab] = useState('all')
  const [activeVideo, setActiveVideo] = useState<string | null>(null)
  const [activeImageModal, setActiveImageModal] = useState<{ image: string; title: string } | null>(null)

  useEffect(() => {
    if (!activeVideo && !activeImageModal) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveVideo(null)
        setActiveImageModal(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeVideo, activeImageModal])

  const filteredImages =
    activeTab === 'all'
      ? galleryItemsList
      : activeTab === 'campus'
      ? galleryItemsList.filter((item) => item.category === 'Campus')
      : activeTab === 'events'
      ? galleryItemsList.filter((item) => item.category === 'Events')
      : galleryItemsList.filter((item) => item.category === 'Industry Exposure')

  const activeModalMeta = activeImageModal ? getImageMeta(activeImageModal.image) : null

  return (
    <>
      {/* SKIPS Highlights Section */}
      <section className="section-defer py-16 md:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="mb-10">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#004d6d]">
              SKIPS <span className="text-[#00397A]">Highlights</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {videoReels.map((video, index) => {
              const meta = getImageMeta(video.thumbnail)
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 group flex flex-col justify-between"
                >
                  <div
                    onClick={() => setActiveVideo(video.videoUrl)}
                    className="relative aspect-video overflow-hidden cursor-pointer"
                  >
                    <Image
                      src={video.thumbnail}
                      alt={video.title}
                      width={meta.width}
                      height={meta.height}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      quality={80}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      decoding="async"
                    />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors flex items-center justify-center pointer-events-none">
                      <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center text-[#004d6d] text-lg pl-0.5 shadow-lg group-hover:scale-110 transition-transform">
                        ▶
                      </div>
                    </div>
                  </div>

                  <div className="p-4">
                    <h3 className="font-bold text-sm sm:text-base text-gray-900 line-clamp-2">
                      {video.title}
                    </h3>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* The SKIPS Gallery Section */}
      <section className="section-defer py-16 md:py-24 bg-[#f8fafc]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="mb-8">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#004d6d] mb-6">
              The SKIPS Gallery
            </h2>

            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {galleryCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider transition-all ${
                    activeTab === cat.id
                      ? 'bg-[#004d6d] text-white shadow-md'
                      : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Gallery Items Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredImages.map((item) => {
              const meta = getImageMeta(item.image)
              return (
                <div
                  key={item.id}
                  onClick={() => setActiveImageModal({ image: item.image, title: item.title })}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-gray-100 group cursor-pointer transition-all duration-300 flex flex-col"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={meta.width}
                      height={meta.height}
                      sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      quality={80}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      decoding="async"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors pointer-events-none" />
                  </div>
                  <div className="p-4 bg-white">
                    <h4 className="text-sm font-bold text-gray-800 line-clamp-2">{item.title}</h4>
                  </div>
                </div>
              )
            })}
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

      {/* Image Lightbox Modal */}
      {activeImageModal && activeModalMeta && (
        <div
          className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setActiveImageModal(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl p-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveImageModal(null)}
              aria-label="Close image modal"
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center font-bold"
            >
              ✕
            </button>
            <Image
              src={activeImageModal.image}
              alt={activeImageModal.title}
              width={activeModalMeta.width}
              height={activeModalMeta.height}
              sizes="(max-width: 768px) 95vw, 768px"
              quality={85}
              className="w-full max-h-[75vh] object-contain rounded-xl"
            />
            <div className="p-4">
              <h3 className="font-bold text-base text-gray-900">{activeImageModal.title}</h3>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
