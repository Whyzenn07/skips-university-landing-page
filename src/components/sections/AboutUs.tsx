'use client'

import { admissionStages, universityStats, careerPaths } from '@/lib/constants'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/Button'

export function AboutUs() {
  return (
    <>
      {/* About Us / Learning Approach */}
      <section id="about" className="py-20 md:py-32 bg-white" aria-labelledby="about-heading">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* Left: Images */}
            <div className="relative animate-fade-in-up">
              <div className="relative">
                {/* Main Image */}
                <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl mb-6">
                  <img
                    src="https://skipsuniversity.edu.in/b-tech-cs/custom/assets/Images/HACKATHONE-1.png"
                    alt="Students at Hackathon"
                    className="w-full h-full object-cover"
                    loading="eager"
                    fetchPriority="high"
                  />
                </div>
                {/* Secondary Image with badge */}
                <div className="relative">
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                    <img
                      src="https://skipsuniversity.edu.in/b-tech-cs/custom/assets/Images/HACKATHONE-2.png"
                      alt="Hackathon Event"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  {/* Floating Badge */}
                  <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-6 max-w-xs animate-fade-in-up animation-delay-200">
                    <div className="flex items-center gap-3">
                      <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <svg className="w-7 h-7 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 text-2xl">160+</h3>
                        <p className="text-sm text-gray-500">Case Studies</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Content */}
            <div>
              <div className="animate-fade-in-up">
                <h2 id="about-heading" className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
                  Beyond the Classroom: Experiential Learning at SKIPS
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-8">
                  An immersive learning approach combining hands-on projects, industry exposure, and innovation-driven experiences to prepare students for real-world tech careers.
                </p>

                <div className="space-y-3 mb-8">
                  {['Tech Treks', 'Gamification', 'Hackathons'].map((item, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-primary/5 transition-colors animate-fade-in-up" style={{ animationDelay: `${(index + 1) * 100}ms` }}>
                      <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
                      <span className="text-gray-700 font-medium">{item}</span>
                    </div>
                  ))}
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-6 mb-8">
                  {universityStats.slice(0, 2).map((stat, index) => (
                    <div key={index} className="p-6 bg-gray-50 rounded-2xl animate-fade-in-up" style={{ animationDelay: `${(index + 1) * 100}ms` }}>
                      <div className="flex items-baseline gap-1 mb-2">
                        <span className="text-4xl md:text-5xl font-bold text-primary">{stat.value}</span>
                        <span className="text-2xl font-bold text-primary">{stat.suffix}</span>
                      </div>
                      <p className="text-gray-600 font-medium">{stat.label}</p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" onClick={() => document.getElementById('contact-modal')?.classList.add('show')}>
                    Apply Now
                  </Button>
                  <Button variant="secondary" size="lg">
                    Brochure
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Admission Process */}
      <section id="admission" className="py-20 md:py-32 bg-gray-50" aria-labelledby="admission-heading">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
            <h2 id="admission-heading" className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
              What Makes B.Tech CS & IT a Better Career Option?
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              We help businesses leverage cutting-edge technology to drive growth, streamline operations, and enhance tailored solutions designed to solve complex challenges.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {admissionStages.map((stage, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-500 animate-fade-in-up relative overflow-hidden"
                style={{ animationDelay: `${(index + 1) * 100}ms` }}
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-primary" />
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-sm font-bold text-primary bg-primary/10 px-3 py-1 rounded-full">{stage.stage}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{stage.title}</h3>
                <ul className="space-y-3">
                  {stage.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-3 text-gray-600">
                      <svg className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Career Prospects */}
      <section id="careers" className="py-20 md:py-32 bg-white" aria-labelledby="careers-heading">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
            <h2 id="careers-heading" className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
              Career Prospects That Define SKIPS
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Numbers that define SKIPS
            </p>
          </div>

          <div className="space-y-8">
            {careerPaths.map((category, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-2xl p-8 md:p-12 animate-fade-in-up"
                style={{ animationDelay: `${(index + 1) * 100}ms` }}
              >
                <h3 className="text-xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-200">{category.category}</h3>
                <ul className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {category.roles.map((role, roleIndex) => (
                    <li key={roleIndex} className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
                      <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
                      <span className="text-gray-700 font-medium">{role}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Your Path to Success */}
      <section id="path-to-success" className="py-20 md:py-32 bg-gray-50" aria-labelledby="path-heading">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
            <h2 id="path-heading" className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
              Your Path to Become a SKIPS Student
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              With add-on certifications, SKIPS students get placed at top companies.
            </p>
          </div>

          <div className="relative animate-fade-in-up">
            <img
              src="https://skipsuniversity.edu.in/b-tech-cs/custom/assets/Images/top-conpany-coruse.jpg"
              alt="Top Companies Hiring SKIPS Graduates"
              className="w-full rounded-2xl shadow-xl hidden md:block"
            />
            <img
              src="https://skipsuniversity.edu.in/b-tech-cs/custom/assets/Images/top-conpany-coruse-mob.jpg"
              alt="Top Companies Hiring SKIPS Graduates"
              className="w-full rounded-2xl shadow-xl md:hidden"
            />
          </div>
        </div>
      </section>
    </>
  )
}