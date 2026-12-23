'use client'

import Image from 'next/image'
import {
  placementCompaniesRow1,
  placementCompaniesRow2,
  placementCompaniesRow3,
  placementCompaniesRow4,
  placementCompaniesRow5,
} from '@/lib/constants'
import { getImageMeta } from '@/lib/image-manifest'

function CompanyTickerRow({
  companies,
  reverse = false,
  duration = 25,
}: {
  companies: { name: string; logo: string }[]
  reverse?: boolean
  duration?: number
}) {
  const duplicated = [...companies, ...companies]

  return (
    <div className="overflow-hidden py-2" style={{ contain: 'layout paint' }}>
      <div
        className={`flex items-center gap-6 ${
          reverse ? 'animate-marquee-reverse' : 'animate-marquee'
        }`}
        style={{
          width: 'max-content',
          animationDuration: `${duration}s`,
        }}
      >
        {duplicated.map((company, index) => {
          const meta = getImageMeta(company.logo)
          return (
            <div
              key={`${company.name}-${index}`}
              className="flex-shrink-0 w-36 sm:w-44 h-20 sm:h-24 bg-white/95 rounded-xl px-4 py-3 flex items-center justify-center shadow-sm hover:shadow-md transition-shadow"
            >
              <Image
                src={company.logo}
                alt={company.name}
                width={meta.width}
                height={meta.height}
                sizes="160px"
                quality={80}
                className="max-w-full max-h-full object-contain"
                decoding="async"
              />
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function PlacementCompanies() {
  return (
    <section id="achievements" className="section-defer py-16 md:py-24 bg-[#0a2336] text-white">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 mb-8">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
          Where SKIPS Students Get Placed
        </h2>
        <p className="text-base sm:text-lg text-white/80 max-w-3xl leading-relaxed">
          SKIPS University prepares students for careers with leading companies across diverse technology and business sectors.
        </p>
      </div>

      <div className="space-y-4">
        <CompanyTickerRow companies={placementCompaniesRow1} duration={20} />
        <CompanyTickerRow companies={placementCompaniesRow2} reverse duration={28} />
        <CompanyTickerRow companies={placementCompaniesRow3} duration={24} />
        <CompanyTickerRow companies={placementCompaniesRow4} reverse duration={30} />
        <CompanyTickerRow companies={placementCompaniesRow5} duration={26} />
      </div>
    </section>
  )
}
