'use client'

import Image from 'next/image'
import { ibmAdvantages } from '@/lib/constants'
import { getImageMeta } from '@/lib/image-manifest'

const IBM_LAB_IMG = '/images/skips/custom/assets/Images/IBM_Skips1.webp'
const TECH_TOOLS_IMG = '/images/skips/custom/assets/Images/tech_tools.webp'

export function IBMAdvantage() {
  const labMeta = getImageMeta(IBM_LAB_IMG)
  const toolsMeta = getImageMeta(TECH_TOOLS_IMG)

  return (
    <section className="section-defer py-16 md:py-24 bg-[#f8fafc] border-y border-gray-100">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Content Left */}
          <div className="lg:col-span-7">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#004d6d] mb-6">
              The IBM Advantage
            </h2>

            <ul className="space-y-3.5 mb-8">
              {ibmAdvantages.map((item, index) => (
                <li key={index} className="flex items-center gap-3 text-base sm:text-lg font-medium text-gray-800">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#004d6d] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="rounded-3xl overflow-hidden shadow-lg border border-gray-200">
              <Image
                src={IBM_LAB_IMG}
                alt="IBM Training & Lab"
                width={labMeta.width}
                height={labMeta.height}
                sizes="(max-width: 1024px) 100vw, 58vw"
                quality={85}
                className="w-full h-auto object-cover"
                decoding="async"
              />
            </div>
          </div>

          {/* Graphic Right */}
          <div className="hidden lg:block lg:col-span-5">
            <div className="rounded-3xl overflow-hidden shadow-xl border border-gray-100 bg-white p-2">
              <Image
                src={TECH_TOOLS_IMG}
                alt="Tech Tools & Ecosystem"
                width={toolsMeta.width}
                height={toolsMeta.height}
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
