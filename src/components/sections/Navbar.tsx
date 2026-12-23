'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { navigation } from '@/lib/constants'
import { getImageMeta } from '@/lib/image-manifest'

interface NavbarProps {
  onOpenModal: () => void
}

const HEADER_LOGO = '/images/skips/custom/assets/Images/header-logo.webp'

export function Navbar({ onOpenModal }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isOffcanvasOpen, setIsOffcanvasOpen] = useState(false)
  const isScrolledRef = useRef(false)
  const logoMeta = getImageMeta(HEADER_LOGO)

  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 20
      if (next !== isScrolledRef.current) {
        isScrolledRef.current = next
        setIsScrolled(next)
      }
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      {/* Sticky Right Admission Form Button */}
      <div className="fixed right-0 top-1/2 -translate-y-1/2 z-40 hidden md:block">
        <button
          onClick={onOpenModal}
          className="bg-[#004d6d] hover:bg-[#00397A] text-white text-xs font-bold uppercase tracking-wider py-3 px-4 rounded-l-lg shadow-xl -rotate-90 origin-bottom-right translate-x-2 transition-all hover:translate-x-0"
        >
          Admission Form 2026
        </button>
      </div>

      {/* Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transform-gpu will-change-transform transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100 py-3'
            : 'bg-white/90 backdrop-blur-sm py-4'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center group" aria-label="SKIPS University Home">
              <div className="relative h-12 w-48 sm:w-56 overflow-hidden">
                <Image
                  src={HEADER_LOGO}
                  alt="SKIPS University"
                  width={logoMeta.width}
                  height={logoMeta.height}
                  sizes="224px"
                  quality={85}
                  preload
                  className="h-full w-auto object-contain"
                />
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              <nav className="flex items-center gap-7">
                {navigation.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-[15px] font-semibold text-gray-800 hover:text-[#004d6d] transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-[#004d6d] hover:after:w-full after:transition-all"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
                <button
                  onClick={onOpenModal}
                  className="px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#004d6d] bg-transparent hover:bg-[#004d6d]/5 border border-[#004d6d] rounded-md transition-all duration-200"
                >
                  get in touch
                </button>

                {/* Sidebar Drawer Toggle Button */}
                <button
                  onClick={() => setIsOffcanvasOpen(true)}
                  className="w-10 h-10 rounded-full flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors"
                  aria-label="Open contact information"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <circle cx="5" cy="12" r="2" />
                    <circle cx="12" cy="12" r="2" />
                    <circle cx="19" cy="12" r="2" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="lg:hidden flex items-center gap-2">
              <button
                onClick={onOpenModal}
                className="px-3 py-1.5 text-xs font-bold uppercase text-white bg-[#004d6d] rounded-md shadow-sm"
              >
                Apply
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
                aria-label="Toggle mobile menu"
              >
                {isMobileMenuOpen ? (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-gray-200 px-6 py-4 animate-fade-in-up shadow-lg">
            <div className="flex flex-col gap-3">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-base font-semibold text-gray-800 hover:text-[#004d6d] py-2 border-b border-gray-100"
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-2 flex flex-col gap-2">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false)
                    onOpenModal()
                  }}
                  className="w-full py-2.5 text-sm font-bold text-center text-white bg-[#004d6d] rounded-lg shadow-sm"
                >
                  Admission Form 2026
                </button>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false)
                    setIsOffcanvasOpen(true)
                  }}
                  className="w-full py-2.5 text-sm font-bold text-center text-[#004d6d] bg-gray-100 rounded-lg"
                >
                  View Contact Details
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Offcanvas Contact Sidebar */}
      {isOffcanvasOpen && (
        <div className="fixed inset-0 z-50 flex justify-end animate-fade-in">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
            onClick={() => setIsOffcanvasOpen(false)}
          />
          <div className="relative w-full max-w-sm bg-white h-full shadow-2xl p-6 flex flex-col justify-between overflow-y-auto z-10 animate-slide-in-right">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                <h3 className="text-xl font-bold text-[#004d6d]">Contact SKIPS</h3>
                <button
                  onClick={() => setIsOffcanvasOpen(false)}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:text-gray-700 hover:bg-gray-100"
                  aria-label="Close sidebar"
                >
                  ✕
                </button>
              </div>

              <div className="mt-8 space-y-6">
                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#004d6d]/10 text-[#004d6d] flex items-center justify-center shrink-0 text-xl font-bold">
                    📞
                  </div>
                  <div>
                    <h4 className="text-xs uppercase font-bold text-gray-400 tracking-wider">Phone</h4>
                    <a
                      href="tel:+919512130000"
                      className="text-base font-bold text-gray-900 hover:text-[#004d6d] transition-colors block mt-0.5"
                    >
                      +91-9512130000
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#004d6d]/10 text-[#004d6d] flex items-center justify-center shrink-0 text-xl font-bold">
                    ✉️
                  </div>
                  <div>
                    <h4 className="text-xs uppercase font-bold text-gray-400 tracking-wider">Email</h4>
                    <a
                      href="mailto:info@skipsuniversity.edu.in"
                      className="text-base font-bold text-gray-900 hover:text-[#004d6d] transition-colors block mt-0.5"
                    >
                      info@skipsuniversity.edu.in
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#004d6d]/10 text-[#004d6d] flex items-center justify-center shrink-0 text-xl font-bold">
                    📍
                  </div>
                  <div>
                    <h4 className="text-xs uppercase font-bold text-gray-400 tracking-wider">Campus Address</h4>
                    <p className="text-sm text-gray-600 mt-1 leading-relaxed">
                      Survey No. 412, SKIPS University Campus, Santej - Khatraj Rd, Sanavad, Ahmedabad, Gujarat 382722
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-gray-100">
              <button
                onClick={() => {
                  setIsOffcanvasOpen(false)
                  onOpenModal()
                }}
                className="w-full py-3 bg-[#004d6d] text-white font-bold text-sm uppercase tracking-wider rounded-lg shadow-md hover:bg-[#00397A] transition-colors"
              >
                Apply Online 2026
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
