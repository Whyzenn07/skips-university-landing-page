'use client'

export function SocialMediaConnect() {
  const socialCards = [
    {
      platform: 'YouTube',
      handle: '@SKIPSUniversity',
      title: 'Follow us on Youtube',
      link: 'https://www.youtube.com/channel/UCk95aHGmHpOBbm1_CThNmGA',
      icon: '▶',
      bgColor: 'bg-red-500',
    },
    {
      platform: 'LinkedIn',
      handle: 'SKIPS University',
      title: 'Join us on LinkedIn',
      link: 'https://www.linkedin.com/company/skips-university',
      icon: 'in',
      bgColor: 'bg-[#0077b5]',
    },
    {
      platform: 'Instagram',
      handle: '@skipsuniversity',
      title: 'Follow on Instagram',
      link: 'https://www.instagram.com/skipsuniversity/',
      icon: '📷',
      bgColor: 'bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600',
    },
  ]

  return (
    <section className="section-defer py-16 md:py-24 bg-[#f8fafc] border-t border-gray-100">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#004d6d]">
            Connect with SKIPS University
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-xl">
            Get a closer look at SKIPS—follow us on social media for real stories, moments, and campus vibes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {socialCards.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl border border-gray-100 flex items-center justify-between group transition-all duration-300"
            >
              <div className="flex items-center gap-5">
                <div
                  className={`w-14 h-14 rounded-2xl ${card.bgColor} text-white flex items-center justify-center text-xl font-bold shadow-md shrink-0`}
                >
                  {card.icon}
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900 group-hover:text-[#004d6d] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs font-semibold text-gray-500">{card.handle}</p>
                </div>
              </div>

              <a
                href={card.link}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-gray-200 group-hover:border-[#004d6d] group-hover:bg-[#004d6d] group-hover:text-white flex items-center justify-center text-gray-600 transition-all shrink-0"
                aria-label={`Open ${card.platform}`}
              >
                →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
