'use client'

import Image from 'next/image'
import { getImageMeta } from '@/lib/image-manifest'

interface WhyChooseUsProps {
  onOpenModal?: () => void
}

const IBM_IMG = '/images/skips/custom/assets/Images/IBM_Skips.webp'
const SIDE_IMG = '/images/skips/custom/assets/Images/3.webp'

export function WhyChooseUs({ onOpenModal: _onOpenModal }: WhyChooseUsProps) {
  void _onOpenModal
  const ibmMeta = getImageMeta(IBM_IMG)
  const sideMeta = getImageMeta(SIDE_IMG)

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Content Left */}
          <div className="lg:col-span-7">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#004d6d] mb-6">
              B. Tech. in CS & IT
            </h2>
            <p className="text-base sm:text-[16px] text-gray-700 leading-relaxed mb-6 text-justify">
              B.Tech. in Computer Science & Information Technology stands apart through its strategic collaboration with IBM — a globally recognized technology leader and one of the world’s most respected brands. This partnership reflects our commitment to delivering not just a degree, but a transformative learning experience aligned with global industry standards. When students learn under a curriculum enriched and co-designed with IBM, they gain exposure to globally benchmarked practices and contemporary industry insights. By choosing our B.Tech. program, students gain the advantage of learning within an ecosystem supported by IBM — opening doors to stronger career prospects, enhanced employability, and global opportunities.
            </p>

            <div className="mb-6 rounded-3xl overflow-hidden shadow-lg border border-gray-100">
              <Image
                src={IBM_IMG}
                alt="IBM SKIPS Collaboration"
                width={ibmMeta.width}
                height={ibmMeta.height}
                sizes="(max-width: 1024px) 100vw, 58vw"
                quality={85}
                className="w-full h-auto object-cover"
                decoding="async"
              />
            </div>

            <p className="text-xs text-gray-500 italic">*IBM Certificates are optional for the students</p>
          </div>

          {/* Graphic Right */}
          <div className="hidden lg:block lg:col-span-5">
            <div className="rounded-3xl overflow-hidden shadow-xl border border-gray-100 bg-gray-50 p-2">
              <Image
                src={SIDE_IMG}
                alt="B.Tech Experience"
                width={sideMeta.width}
                height={sideMeta.height}
                sizes="(max-width: 1024px) 0px, 42vw"
                quality={85}
                className="w-full h-auto object-contain"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
