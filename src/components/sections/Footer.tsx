'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { footerLinks } from '@/lib/constants'
import { getImageMeta } from '@/lib/image-manifest'

interface FooterProps {
  onOpenModal: () => void
}

const FOOTER_LOGO = '/images/skips/custom/assets/Images/header-logo.webp'

export function Footer({ onOpenModal }: FooterProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null)
  const [shouldLoadMap, setShouldLoadMap] = useState(false)
  const logoMeta = getImageMeta(FOOTER_LOGO)

  useEffect(() => {
    const el = mapContainerRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoadMap(true)
          observer.disconnect()
        }
      },
      { rootMargin: '400px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      {/* Collaboration Banner CTA */}
      <section className="section-defer bg-[#004d6d] text-white py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 p-8 sm:p-12 rounded-3xl bg-[#00397A]/60 border border-white/10 backdrop-blur-sm">
            <div>
              <p className="text-xs sm:text-sm uppercase font-bold tracking-widest text-[#7faf81] mb-2">
                Let&apos;s Collaborate
              </p>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight text-white">
                LET&apos;S ACHIEVE YOUR FUTURE
              </h2>
            </div>

            <button
              onClick={onOpenModal}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-[#004d6d] font-bold text-sm sm:text-base uppercase tracking-wider hover:bg-[#7faf81] hover:text-white shadow-xl transition-all duration-300 shrink-0"
            >
              <span>Get in Touch</span>
              <span className="text-lg">→</span>
            </button>
          </div>
        </div>
      </section>

      {/* Google Maps Embed (lazy-mounted on scroll) */}
      <div
        ref={mapContainerRef}
        className="w-full h-80 sm:h-96 relative border-y border-gray-300 bg-gray-100"
      >
        {shouldLoadMap ? (
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3669.3217336531816!2d72.4457218!3d23.1219124!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e9d830efb078f%3A0x14591ab6fa23e38f!2sSKIPS%20University!5e0!3m2!1sen!2sin!4v1766647420823!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="SKIPS University Location"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-sm font-medium text-gray-500">
            Loading SKIPS University campus map...
          </div>
        )}
      </div>

      {/* Footer Main */}
      <footer id="contact" className="section-defer bg-[#071a28] text-white pt-16 pb-12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          {/* Contact 4 Columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-12 border-b border-gray-800">
            {/* Column 1: Address */}
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#004d6d] flex items-center justify-center text-lg">
                📍
              </div>
              <h4 className="text-base font-bold text-white">SKIPS University</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                {footerLinks.contact.address}
              </p>
            </div>

            {/* Column 2: Phone */}
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#004d6d] flex items-center justify-center text-lg">
                📞
              </div>
              <h4 className="text-base font-bold text-white">Call Us</h4>
              <a
                href={`tel:${footerLinks.contact.phone}`}
                className="text-sm font-semibold text-gray-300 hover:text-white transition-colors block"
              >
                {footerLinks.contact.phone}
              </a>
            </div>

            {/* Column 3: Email */}
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#004d6d] flex items-center justify-center text-lg">
                ✉️
              </div>
              <h4 className="text-base font-bold text-white">Email Us</h4>
              <a
                href={`mailto:${footerLinks.contact.email}`}
                className="text-sm font-semibold text-gray-300 hover:text-white transition-colors block"
              >
                {footerLinks.contact.email}
              </a>
            </div>

            {/* Column 4: Academic Verification */}
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#004d6d] flex items-center justify-center text-lg">
                🎓
              </div>
              <h4 className="text-base font-bold text-white">Academic Document Verification Email</h4>
              <a
                href={`mailto:${footerLinks.contact.academicEmail}`}
                className="text-sm font-semibold text-gray-300 hover:text-white transition-colors block"
              >
                {footerLinks.contact.academicEmail}
              </a>
            </div>
          </div>

          {/* Quick links & Socials */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-10 border-b border-gray-800">
            <div>
              <div className="inline-flex items-center bg-white rounded-xl px-4 py-2 mb-4 shadow-sm">
                <Image
                  src={FOOTER_LOGO}
                  alt="SKIPS University"
                  width={logoMeta.width}
                  height={logoMeta.height}
                  sizes="180px"
                  quality={85}
                  className="h-10 w-auto object-contain"
                  decoding="async"
                />
              </div>
              <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
                Empowering students with industry-relevant education, modern research, and global computing careers.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-gray-300 mb-4">Quick Navigation</h4>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {footerLinks.quickLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="text-xs text-gray-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-gray-300 mb-4">Offered Programs</h4>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {footerLinks.courses.map((course) => (
                  <button
                    key={course.label}
                    onClick={onOpenModal}
                    className="text-xs text-gray-400 hover:text-white transition-colors text-left"
                  >
                    {course.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Copyright Bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-gray-500">
              © {new Date().getFullYear()} SKIPS University. All Rights Reserved.
            </p>
            <div className="flex items-center gap-6 text-xs text-gray-500">
              <span>B.Tech in CS & IT Admissions Open</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Action Buttons */}
      {/* Return to Top */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-[#004d6d] hover:bg-[#00397A] text-white shadow-xl flex items-center justify-center text-lg transition-all hover:scale-110"
        aria-label="Return to top"
      >
        ↑
      </button>

      {/* WhatsApp Floating Icon */}
      <a
        href="https://wa.me/919512130000"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-20 right-6 z-40 w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#1ebd59] text-white shadow-xl flex items-center justify-center text-2xl transition-all hover:scale-110"
        aria-label="Contact on WhatsApp"
      >
        💬
      </a>
    </>
  )
}
