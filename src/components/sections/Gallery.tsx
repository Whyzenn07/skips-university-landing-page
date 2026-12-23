"use client";

import { useState } from "react";
import Image from "next/image";

const categories = [
  "All",
  "Campus",
  "Guest Lectures",
  "Events",
  "Activities",
];

const galleryItems = [
  { id: 1, image: "/images/gallery/campus-1.jpg", title: "Campus", category: "Campus" },
  { id: 2, image: "/images/gallery/guest-1.jpg", title: "Guest Lecture", category: "Guest Lectures" },
  { id: 3, image: "/images/gallery/event-1.jpg", title: "College Fest", category: "Events" },
  { id: 4, image: "/images/gallery/campus-2.jpg", title: "Seminar Room", category: "Campus" },
  { id: 5, image: "/images/gallery/guest-2.jpg", title: "Industry Expert", category: "Guest Lectures" },
  { id: 6, image: "/images/gallery/event-2.jpg", title: "Welcome Party", category: "Events" },
  { id: 7, image: "/images/gallery/activity-1.jpg", title: "Live Workshop", category: "Activities" },
  { id: 8, image: "/images/gallery/campus-3.jpg", title: "Lab", category: "Campus" },
  { id: 9, image: "/images/gallery/event-3.jpg", title: "Sports Day", category: "Events" },
  { id: 10, image: "/images/gallery/guest-3.jpg", title: "Tech Talk", category: "Guest Lectures" },
  { id: 11, image: "/images/gallery/campus-4.jpg", title: "Playground", category: "Campus" },
  { id: 12, image: "/images/gallery/activity-2.jpg", title: "Workshop", category: "Activities" },
];

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <section className="py-12 sm:py-20 bg-white">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <h2 className="text-3xl sm:text-4xl font-bold text-[#123652] mb-8">
          Campus Gallery
        </h2>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-[13px] font-semibold transition-all ${
                activeCategory === cat
                  ? "bg-[#004d6d] text-white"
                  : "bg-[#f0f0f0] text-[#666] hover:bg-[#e0e0e0]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="relative aspect-square rounded-xl overflow-hidden group cursor-pointer"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-white text-[13px] font-bold">{item.title}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
