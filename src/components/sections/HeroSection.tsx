"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

const slides = [
  {
    id: 1,
    desktopImage: "/images/hero/slide-1.jpg",
    mobileImage: "/images/hero/slide-1-mobile.jpg",
    alt: "SKIPS University Campus Live",
  },
  {
    id: 2,
    desktopImage: "/images/hero/slide-2.jpg",
    mobileImage: "/images/hero/slide-2-mobile.jpg",
    alt: "SKIPS University Campus",
  },
  {
    id: 3,
    desktopImage: "/images/hero/slide-3.jpg",
    mobileImage: "/images/hero/slide-3-mobile.jpg",
    alt: "SKIPS University Campus View",
  },
  {
    id: 4,
    desktopImage: "/images/hero/slide-4.jpg",
    mobileImage: "/images/hero/slide-4-mobile.jpg",
    alt: "SKIPS University Events",
  },
];

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <section id="top" className="relative w-full h-[60vh] sm:h-[70vh] lg:h-[90vh] overflow-hidden bg-black">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          {/* Desktop Image */}
          <Image
            src={slide.desktopImage}
            alt={slide.alt}
            fill
            priority={index === 0}
            className="object-cover hidden sm:block"
            sizes="100vw"
          />
          {/* Mobile Image */}
          <Image
            src={slide.mobileImage}
            alt={slide.alt}
            fill
            priority={index === 0}
            className="object-cover sm:hidden"
            sizes="100vw"
          />
        </div>
      ))}

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

      {/* Slide Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? "w-8 bg-white"
                : "w-2.5 bg-white/50 hover:bg-white/75"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
