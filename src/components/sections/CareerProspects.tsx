'use client'

import { careerColumns } from '@/lib/constants'

export function CareerProspects() {
  return (
    <section className="section-defer py-16 md:py-24 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#004d6d] mb-10">
          Career Prospects
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {careerColumns.map((column, colIndex) => (
            <div
              key={colIndex}
              className="rounded-2xl border border-gray-200 bg-[#f8fafc] p-6 hover:shadow-md transition-shadow"
            >
              <ul className="space-y-4">
                {column.map((role, roleIndex) => (
                  <li key={roleIndex} className="flex items-center gap-3 text-sm sm:text-base font-semibold text-gray-800">
                    <span className="w-2.5 h-2.5 shrink-0 rounded-full bg-[#004d6d]" />
                    <span>{role}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
