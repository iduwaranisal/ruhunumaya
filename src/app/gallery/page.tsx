"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, ChevronLeft, ChevronRight, X } from "lucide-react";
import { ALL_GALLERY_PHOTOS, type GalleryPhoto } from "@/data/resort";

type CategoryFilter =
  | "All"
  | "Aerial & Exterior"
  | "Rooms & Cabanas"
  | "Lake & Activities"
  | "Wildlife & Safari";

const CATEGORIES: CategoryFilter[] = [
  "All",
  "Aerial & Exterior",
  "Rooms & Cabanas",
  "Lake & Activities",
  "Wildlife & Safari",
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const photos: GalleryPhoto[] =
    activeCategory === "All"
      ? ALL_GALLERY_PHOTOS
      : ALL_GALLERY_PHOTOS.filter((p) => p.category === activeCategory);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight")
        setSelectedIndex((i) => (i === null ? null : (i + 1) % photos.length));
      if (e.key === "ArrowLeft")
        setSelectedIndex((i) =>
          i === null ? null : (i - 1 + photos.length) % photos.length
        );
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, photos.length]);

  const countFor = (cat: CategoryFilter) =>
    cat === "All"
      ? ALL_GALLERY_PHOTOS.length
      : ALL_GALLERY_PHOTOS.filter((p) => p.category === cat).length;

  return (
    <div className="min-h-screen bg-[#162219] pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#8FA38B] hover:text-[#F2EFE7] transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Home
            </Link>
            <h1 className="font-serif text-4xl sm:text-6xl text-[#F2EFE7] leading-tight">
              The Resort{" "}
              <span className="italic text-[#8FA38B]">Gallery.</span>
            </h1>
            <p className="text-sm sm:text-base text-[#B5BEB4] max-w-xl">
              Every cabana, lake view, and wildlife moment around Ruhunumaya Nature
              Resorts in Bundala.
            </p>
          </div>

          <Link
            href="/booking"
            className="inline-flex items-center gap-2 rounded-full bg-[#F2EFE7] text-[#162219] px-5 py-2.5 text-sm font-semibold hover:bg-[#C4A46A] transition self-start"
          >
            Book a Stay
          </Link>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 pb-2 border-b border-[#F2EFE7]/10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setActiveCategory(cat);
                setSelectedIndex(null);
              }}
              className={`px-4 py-2 rounded-full text-xs font-medium transition ${
                activeCategory === cat
                  ? "bg-[#F2EFE7] text-[#162219]"
                  : "bg-[#1F2D23] text-[#B5BEB4] hover:text-[#F2EFE7] border border-[#F2EFE7]/10"
              }`}
            >
              {cat} ({countFor(cat)})
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {photos.map((photo, idx) => (
            <button
              key={`${photo.src}-${idx}`}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="group relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#1F2D23] border border-[#F2EFE7]/10 text-left focus:outline-none focus:ring-2 focus:ring-[#C4A46A]"
            >
              <Image
                src={photo.src}
                alt={photo.title}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111A14]/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-[#C4A46A]">
                    {photo.category}
                  </p>
                  <p className="text-xs text-[#F2EFE7] font-medium mt-0.5">
                    {photo.title}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedIndex !== null && photos[selectedIndex] && (
        <div
          className="fixed inset-0 z-50 bg-[#0B120D]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedIndex(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-[#1F2D23] text-[#F2EFE7] hover:bg-[#F2EFE7] hover:text-[#162219] flex items-center justify-center transition"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex((selectedIndex - 1 + photos.length) % photos.length);
            }}
            aria-label="Previous image"
            className="absolute left-4 sm:left-8 w-11 h-11 rounded-full bg-[#1F2D23]/90 text-[#F2EFE7] hover:bg-[#F2EFE7] hover:text-[#162219] flex items-center justify-center transition z-10"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div
            className="relative max-w-5xl w-full max-h-[82vh] flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-[70vh]">
              <Image
                src={photos[selectedIndex].src}
                alt={photos[selectedIndex].title}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
            <div className="text-center space-y-1">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#C4A46A]">
                {photos[selectedIndex].category} · {selectedIndex + 1} / {photos.length}
              </p>
              <p className="text-sm sm:text-base text-[#F2EFE7]">
                {photos[selectedIndex].title}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex((selectedIndex + 1) % photos.length);
            }}
            aria-label="Next image"
            className="absolute right-4 sm:right-8 w-11 h-11 rounded-full bg-[#1F2D23]/90 text-[#F2EFE7] hover:bg-[#F2EFE7] hover:text-[#162219] flex items-center justify-center transition z-10"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
