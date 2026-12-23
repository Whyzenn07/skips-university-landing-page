'use client'

import { companyLogos } from '@/lib/constants'
import { cn } from '@/lib/utils'

export function Placements() {
  // Split logos into groups for multiple slider rows
  const logosPerRow = 6
  const logoGroups = []
  for (let i = 0; i < companyLogos.length; i += logosPerRow) {
    logoGroups.push(companyLogos.slice(i, i + logosPerRow))
  }

  return (
    <section id="placements" className="py-20 md:py-32 bg-white" aria-labelledby="placements-heading">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
          <h2 id="placements-heading" className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
            Where SKIPS Students Get Placed
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            SKIPS University prepares students for careers with leading companies across diverse technology and business sectors.
          </p>
        </div>

        {/* Company Logo Sliders */}
        <div className="space-y-8">
          {logoGroups.map((logos, groupIndex) => (
            <div
              key={groupIndex}
              className="overflow-hidden animate-fade-in-up"
              style={{ animationDelay: `${groupIndex * 100}ms` }}
              aria-label={`Company logos row ${groupIndex + 1}`}
            >
              {/* Duplicate for infinite scroll */}
              <div className="flex animate-marquee" style={{ animationDuration: `${logos.length * 3}s` }} aria-hidden="true">
                {[...logos, ...logos].map((logo, index) => (
                  <div
                    key={`${groupIndex}-${index}`}
                    className="flex-shrink-0 w-48 md:w-56 lg:w-64 px-4"
                    style={{ flex: '0 0 auto' }}
                  >
                    <div className="bg-gray-50 rounded-xl p-6 h-full flex items-center justify-center min-h-[100px]">
                      <img
                        src={logo}
                        alt=""
                        className="max-w-full max-h-[80px] object-contain grayscale hover:grayscale-0 transition-all duration-300 opacity-70 hover:opacity-100"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Awards */}
        <div className="mt-16 animate-fade-in-up">
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-10">Recognitions & Awards</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6">
            {[
              'https://skipsuniversity.edu.in/b-tech-cs/custom/assets/Images/LOGO%20ICON-01.png',
              'https://skipsuniversity.edu.in/b-tech-cs/custom/assets/Images/LOGO%20ICON-02.png',
              'https://skipsuniversity.edu.in/b-tech-cs/custom/assets/Images/LOGO%20ICON-03.png',
              'https://skipsuniversity.edu.in/b-tech-cs/custom/assets/Images/LOGO%20ICON-04.png',
              'https://skipsuniversity.edu.in/b-tech-cs/custom/assets/Images/LOGO%20ICON-05.png',
              'https://skipsuniversity.edu.in/b-tech-cs/custom/assets/Images/LOGO%20ICON-06.png',
              'https://skipsuniversity.edu.in/b-tech-cs/custom/assets/Images/LOGO%20ICON-07.png',
              'https://skipsuniversity.edu.in/b-tech-cs/custom/assets/Images/LOGO%20ICON-08.png',
            ].map((award, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-shadow flex items-center justify-center min-h-[100px]">
                <img
                  src={award}
                  alt="Award"
                  className="max-w-full max-h-[60px] object-contain"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}