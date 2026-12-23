'use client'

import { useState, useEffect } from 'react'
import dynamic from 'next/dynamic'
import { Navbar } from '@/components/sections/Navbar'
import { Hero } from '@/components/sections/Hero'
import { ScrollingTicker } from '@/components/sections/ScrollingTicker'
import { WhyChooseUs } from '@/components/sections/WhyChooseUs'
import { IBMAdvantage } from '@/components/sections/IBMAdvantage'
import { WhyThisCourse } from '@/components/sections/WhyThisCourse'
import { BeyondClassroom } from '@/components/sections/BeyondClassroom'
import { CareerProspects } from '@/components/sections/CareerProspects'
import { AddonCertifications } from '@/components/sections/AddonCertifications'
import { Students } from '@/components/sections/Students'
import { PlacementCompanies } from '@/components/sections/PlacementCompanies'
import { Rankings } from '@/components/sections/Rankings'
import { Services } from '@/components/sections/Services'
import { AdmissionBanner } from '@/components/sections/AdmissionBanner'
import { HistoryBanner } from '@/components/sections/HistoryBanner'
import { ApplicationProcess } from '@/components/sections/ApplicationProcess'
import { ComparisonBanner } from '@/components/sections/ComparisonBanner'
import { ScrollingTicker2 } from '@/components/sections/ScrollingTicker2'
import { NumbersSection } from '@/components/sections/NumbersSection'
import { News } from '@/components/sections/News'
import { SocialMediaConnect } from '@/components/sections/SocialMediaConnect'
import { Footer } from '@/components/sections/Footer'

const Faculty = dynamic(() =>
  import('@/components/sections/Faculty').then((mod) => ({ default: mod.Faculty }))
)
const Portfolio = dynamic(() =>
  import('@/components/sections/Portfolio').then((mod) => ({ default: mod.Portfolio }))
)
const AdmissionModal = dynamic(
  () => import('@/components/forms/AdmissionModal').then((mod) => ({ default: mod.AdmissionModal })),
  { ssr: false }
)

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Auto-open modal shortly after load, matching original website behavior
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsModalOpen(true)
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  const handleOpenModal = () => setIsModalOpen(true)
  const handleCloseModal = () => setIsModalOpen(false)

  return (
    <div className="min-h-screen bg-white text-[#333] flex flex-col font-sans selection:bg-[#004d6d] selection:text-white">
      <Navbar onOpenModal={handleOpenModal} />

      <main className="flex-1 pt-16 sm:pt-20">
        {/* 1. Hero Banner Slider */}
        <Hero onOpenModal={handleOpenModal} />

        {/* 2. Scrolling Ticker 1 (Icons 01-07) */}
        <ScrollingTicker />

        {/* 3. B.Tech in CS & IT (IBM Collaboration) */}
        <WhyChooseUs onOpenModal={handleOpenModal} />

        {/* 4. The IBM Advantage */}
        <IBMAdvantage />

        {/* 5. Choosing B.Tech in CS & IT - A Smart Career Move */}
        <WhyThisCourse onOpenModal={handleOpenModal} />

        {/* 6. Beyond the Classroom: Experiential Learning at SKIPS */}
        <BeyondClassroom onOpenModal={handleOpenModal} />

        {/* 7. Career Prospects */}
        <CareerProspects />

        {/* 8. Path to Success with Add-on Certifications */}
        <AddonCertifications />

        {/* 9. SKIPS Student Stories */}
        <Students />

        {/* 10. Where SKIPS Students Get Placed */}
        <PlacementCompanies />

        {/* 11. Recognised for Excellence / Rankings & Awards */}
        <Rankings />

        {/* 12. The Advantage of Choosing SKIPS University */}
        <Services />

        {/* 13. Admission Banner */}
        <AdmissionBanner onOpenModal={handleOpenModal} />

        {/* 14. History Banner (Journey of SKIPS) */}
        <HistoryBanner />

        {/* 15. Application Process (Stages 1, 2, 3) */}
        <ApplicationProcess />

        {/* 16. Comparison Banner */}
        <ComparisonBanner />

        {/* 17. Scrolling Ticker 2 (Icons 08-15) */}
        <ScrollingTicker2 />

        {/* 18. Numbers That Define SKIPS */}
        <NumbersSection onOpenModal={handleOpenModal} />

        {/* 19. Expert Faculty Shaping Future Leaders */}
        <Faculty />

        {/* 20. SKIPS Highlights (Reels) & The SKIPS Gallery */}
        <Portfolio />

        {/* 21. SKIPS in News */}
        <News />

        {/* 22. Connect with SKIPS University (Socials) */}
        <SocialMediaConnect />
      </main>

      {/* 23. Footer & Map */}
      <Footer onOpenModal={handleOpenModal} />

      {/* 24. Admission Popup Form Modal */}
      <AdmissionModal isOpen={isModalOpen} onClose={handleCloseModal} />
    </div>
  )
}