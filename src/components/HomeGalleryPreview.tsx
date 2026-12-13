"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { ALL_GALLERY_PHOTOS, HOME_GALLERY_PREVIEW } from "@/data/resort";
import { Reveal } from "@/components/MotionPrimitives";

export function HomeGalleryPreview() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight")
        setSelectedIndex((i) =>
          i === null ? null : (i + 1) % HOME_GALLERY_PREVIEW.length
        );
      if (e.key === "ArrowLeft")
        setSelectedIndex((i) =>
          i === null
            ? null
            : (i - 1 + HOME_GALLERY_PREVIEW.length) % HOME_GALLERY_PREVIEW.length
        );
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex]);

  return (
    <section className="py-20 sm:py-28 bg-[#162219] relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[460px] h-[460px] bg-[radial-gradient(circle,rgba(143,163,139,0.09),transparent_65%)] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <Reveal className="space-y-3 max-w-xl">
            <p className="text-xs uppercase tracking-[0.22em] text-[#C4A46A]">
              04 · Photo Journal
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#F2EFE7] leading-[1.08]">
              Glimpses of{" "}
              <span className="italic text-[#8FA38B]">Ruhunumaya.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-3 rounded-full bg-[#F2EFE7] text-[#162219] pl-6 pr-2.5 py-2.5 text-sm font-semibold hover:bg-[#C4A46A] transition self-start shadow-lg"
            >
              View All Images ({ALL_GALLERY_PHOTOS.length})
              <span className="w-8 h-8 rounded-full bg-[#162219] text-[#F2EFE7] flex items-center justify-center">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </Link>
          </Reveal>
        </div>

        {/* Exactly 10 curated images */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 sm:gap-4">
          {HOME_GALLERY_PREVIEW.map((photo, idx) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`group relative overflow-hidden rounded-2xl border border-[#F2EFE7]/10 bg-[#1F2D23] text-left focus:outline-none focus:ring-2 focus:ring-[#C4A46A] ${
                idx === 0 || idx === 5
                  ? "col-span-2 aspect-[16/10]"
                  : idx === 2
                  ? "aspect-[4/5] rounded-t-[4rem]"
                  : "aspect-[4/5]"
              }`}
            >
              <Image
                src={photo.src}
                alt={photo.title}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-108"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111A14]/85 via-[#111A14]/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4">
                <span className="self-end w-8 h-8 rounded-full bg-[#162219]/80 text-[#F2EFE7] flex items-center justify-center">
                  <Expand className="w-3.5 h-3.5" />
                </span>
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

      {/* Home Quick Lightbox */}
      {selectedIndex !== null && HOME_GALLERY_PREVIEW[selectedIndex] && (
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
              setSelectedIndex(
                (selectedIndex - 1 + HOME_GALLERY_PREVIEW.length) %
                  HOME_GALLERY_PREVIEW.length
              );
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
                src={HOME_GALLERY_PREVIEW[selectedIndex].src}
                alt={HOME_GALLERY_PREVIEW[selectedIndex].title}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
            <div className="text-center space-y-1">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#C4A46A]">
                {HOME_GALLERY_PREVIEW[selectedIndex].category} ·{" "}
                {selectedIndex + 1} / {HOME_GALLERY_PREVIEW.length}
              </p>
              <p className="text-sm sm:text-base text-[#F2EFE7]">
                {HOME_GALLERY_PREVIEW[selectedIndex].title}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex(
                (selectedIndex + 1) % HOME_GALLERY_PREVIEW.length
              );
            }}
            aria-label="Next image"
            className="absolute right-4 sm:right-8 w-11 h-11 rounded-full bg-[#1F2D23]/90 text-[#F2EFE7] hover:bg-[#F2EFE7] hover:text-[#162219] flex items-center justify-center transition z-10"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </section>
  );
}
