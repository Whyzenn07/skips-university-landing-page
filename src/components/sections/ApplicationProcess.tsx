'use client'

import { admissionStages } from '@/lib/constants'

export function ApplicationProcess() {
  return (
    <section className="section-defer py-16 md:py-24 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#004d6d] mb-12">
          Steps to Become a <span className="text-[#00397A]">SKIPS Student</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {admissionStages.map((stage, index) => (
            <div
              key={index}
              className="rounded-3xl border border-gray-200 bg-[#f8fafc] p-8 shadow-sm hover:shadow-xl transition-all duration-300 relative group"
            >
              <div className="text-5xl sm:text-6xl font-black text-transparent stroke-text group-hover:text-[#004d6d]/10 mb-4 transition-colors">
                {stage.stage}
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-6 pb-2 border-b border-gray-200">
                {stage.title}
              </h3>

              <ul className="space-y-3">
                {stage.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-start gap-3 text-sm sm:text-base text-gray-700 leading-relaxed">
                    <span className="w-2 h-2 mt-2 rounded-full bg-[#004d6d] shrink-0" />
                    <span>{item}</span>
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
