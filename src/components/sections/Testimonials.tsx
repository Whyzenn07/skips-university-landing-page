"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

const reviews = [
  { id: 1, image: "/images/reviews/Review-1.jpg", name: "Student Review 1" },
  { id: 2, image: "/images/reviews/Review-2.jpg", name: "Student Review 2" },
  { id: 3, image: "/images/reviews/Review-3.jpg", name: "Student Review 3" },
  { id: 4, image: "/images/reviews/Review-4.jpg", name: "Student Review 4" },
];

export function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % reviews.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section id="students" className="py-12 sm:py-16 bg-white">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <h2 className="text-3xl sm:text-4xl font-bold text-[#123652] mb-10">
          SKIPS Student Stories
        </h2>

        {/* Testimonial Slider */}
        <div className="relative overflow-hidden">
          <div className="flex transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${current * 100}%)` }}>
            {reviews.map((review) => (
              <div key={review.id} className="w-full flex-shrink-0 px-2 sm:px-4">
                <div className="relative aspect-video sm:aspect-[16/10] rounded-2xl overflow-hidden max-w-4xl mx-auto">
                  <Image
                    src={review.image}
                    alt={review.name}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {reviews.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  index === current
                    ? "w-8 bg-[#004d6d]"
                    : "w-2.5 bg-[#ccc] hover:bg-[#999]"
                }`}
                aria-label={`Go to review ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
