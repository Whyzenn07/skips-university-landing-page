"use client";

import { footerLinks } from "@/lib/constants";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#123652] text-white">
      {/* Let's Collaborate CTA */}
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-10 sm:py-14">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-[13px] text-white/60 font-medium mb-1">Let&apos;s Collaborate</h3>
              <h2 className="text-2xl sm:text-3xl font-bold">LET&apos;S ACHIEVE YOUR FUTURE</h2>
            </div>
            <a
              href="mailto:info@skipsuniversity.edu.in"
              className="inline-flex items-center gap-3 rounded-full bg-white/10 px-6 py-3 text-[14px] font-bold text-white hover:bg-white/20 transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
              Get in Touch
            </a>
          </div>
        </div>
      </div>

      {/* Google Maps */}
      <div className="w-full h-[300px] sm:h-[400px]">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3669.3217336531816!2d72.4457218!3d23.1219124!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e9d830efb078f%3A0x14591ab6fa23e38f!2sSKIPS%20University!5e0!3m2!1sen!2sin!4v1766647420823!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="SKIPS University Location"
        />
      </div>

      {/* Footer Main Content */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-10 sm:py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Address */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="grid h-9 w-9 place-items-center rounded-full bg-white/10">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <h4 className="font-bold text-[14px]">SKIPS University</h4>
              </div>
              <p className="text-[13px] text-white/60 leading-relaxed">
                {footerLinks.contact.address}
              </p>
            </div>

            {/* Phone */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="grid h-9 w-9 place-items-center rounded-full bg-white/10">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                  </svg>
                </div>
                <h4 className="font-bold text-[14px]">Call Us</h4>
              </div>
              <a href="tel:+919512130000" className="text-[13px] text-white/60 hover:text-white transition-colors">
                {footerLinks.contact.phone}
              </a>
            </div>

            {/* Email */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="grid h-9 w-9 place-items-center rounded-full bg-white/10">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <h4 className="font-bold text-[14px]">Email Us</h4>
              </div>
              <a href="mailto:info@skipsuniversity.edu.in" className="text-[13px] text-white/60 hover:text-white transition-colors">
                {footerLinks.contact.email}
              </a>
            </div>

            {/* Academic Verification */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="grid h-9 w-9 place-items-center rounded-full bg-white/10">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <h4 className="font-bold text-[14px]">Academic Verification</h4>
              </div>
              <a href="mailto:info@skipsuniversity.edu.in" className="text-[13px] text-white/60 hover:text-white transition-colors">
                {footerLinks.contact.email}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[12px] text-white/40">
            &copy; {year} SKIPS University. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-[12px] text-white/40">
            <a href="#" className="hover:text-white/70 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white/70 transition-colors">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
