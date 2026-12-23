"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/lib/constants";

export function Navbar({ onOpenModal }: { onOpenModal: () => void }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm"
            : "bg-white"
        }`}
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="flex h-[72px] items-center justify-between">
            {/* Logo */}
            <a href="#top" className="flex items-center gap-2 shrink-0">
              <img
                src="https://skipsuniversity.edu.in/b-tech-cs/custom/assets/Images/header-logo.png"
                alt="SKIPS University"
                className="h-10 w-auto object-contain"
              />
            </a>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-7">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-[14px] font-semibold text-[#333] hover:text-[#004d6d] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Right Side */}
            <div className="hidden lg:flex items-center gap-3">
              <button
                type="button"
                onClick={onOpenModal}
                className="rounded-[6px] bg-[#7faf81] px-5 py-2.5 text-[13px] font-bold text-white hover:bg-[#6b9970] transition-colors"
              >
                get in touch
              </button>
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="grid h-10 w-10 place-items-center rounded-lg border border-[#e0e0e0] bg-white hover:bg-gray-50 transition-colors"
                aria-label="Open menu"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <circle cx="3" cy="3" r="2" fill="#004d6d" />
                  <circle cx="10" cy="3" r="2" fill="#004d6d" />
                  <circle cx="17" cy="3" r="2" fill="#004d6d" />
                  <circle cx="3" cy="10" r="2" fill="#004d6d" />
                  <circle cx="10" cy="10" r="2" fill="#004d6d" />
                  <circle cx="17" cy="10" r="2" fill="#004d6d" />
                  <circle cx="3" cy="17" r="2" fill="#004d6d" />
                  <circle cx="10" cy="17" r="2" fill="#004d6d" />
                  <circle cx="17" cy="17" r="2" fill="#004d6d" />
                </svg>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-lg border border-[#e0e0e0] lg:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className="border-t border-[#e0e0e0] bg-white lg:hidden">
            <div className="mx-auto max-w-[1440px] px-4 py-4">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-4 py-3 text-[15px] font-semibold text-[#333] hover:bg-gray-50"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenModal();
                }}
                className="mt-3 w-full rounded-[6px] bg-[#7faf81] px-5 py-3 text-[14px] font-bold text-white"
              >
                get in touch
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-[100]">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="absolute right-0 top-0 h-full w-[360px] max-w-[85vw] bg-white shadow-2xl animate-slide-in">
            <div className="flex items-center justify-between border-b border-[#e0e0e0] p-6">
              <h3 className="text-lg font-bold text-[#123652]">Contact Info</h3>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="grid h-8 w-8 place-items-center rounded-full hover:bg-gray-100"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-6 space-y-6">
              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-[#004d6d]/10 text-[#004d6d]">
                  📞
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#123652]">Phone</h4>
                  <a href="tel:+919512130000" className="text-sm text-[#666] hover:text-[#004d6d]">
                    +91-9512130000
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-[#004d6d]/10 text-[#004d6d]">
                  ✉️
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#123652]">Email</h4>
                  <a href="mailto:info@skipsuniversity.edu.in" className="text-sm text-[#666] hover:text-[#004d6d]">
                    info@skipsuniversity.edu.in
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-[#004d6d]/10 text-[#004d6d]">
                  📍
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#123652]">Address</h4>
                  <p className="text-sm text-[#666] leading-relaxed">
                    Survey No. 412, SKIPS University Campus, Santej - Khatraj Rd, Sanavad, Ahmedabad, Gujarat 382722
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
