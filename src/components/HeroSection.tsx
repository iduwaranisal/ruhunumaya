"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { RotatingStamp } from "@/components/MotionPrimitives";

const HERO_SLIDES = [
  {
    src: "/images/booking/aerial/928555124.jpg",
    eyebrow: "Bundala · Southern Sri Lanka",
    headlineStart: "Nature is not a place to visit.",
    headlineItalic: "It’s home.",
    subtitle:
      "Wooden A-frame cabanas and lakefront cottages on the edge of Bundala National Park.",
  },
  {
    src: "/images/booking/exterior-night/928555089.jpg",
    eyebrow: "Lakeside Cottages · Pallemalala",
    headlineStart: "Quiet nights under",
    headlineItalic: "lantern-lit palms.",
    subtitle:
      "Home-cooked Sri Lankan dishes, an outdoor fireplace, and zero city noise.",
  },
  {
    src: "/images/booking/lake-activities/928555122.jpg",
    eyebrow: "Water & Wilds",
    headlineStart: "Drift out before",
    headlineItalic: "the sun clears the reeds.",
    subtitle:
      "Step from the garden lawn to calm backwaters, kingfishers, and coastal wildlife.",
  },
];

export function HeroSection() {
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[slideIdx];

  return (
    <section className="relative min-h-[94vh] flex items-end pb-16 sm:pb-24 pt-28 overflow-hidden">
      <AnimatePresence mode="sync">
        <motion.div
          key={current.src}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={current.src}
            alt={current.headlineStart}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-t from-[#162219] via-[#162219]/50 to-[#162219]/40" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(196,164,106,0.16),transparent_48%)] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full flex flex-col lg:flex-row lg:items-end justify-between gap-10">
        <div className="max-w-2xl space-y-6">
          <motion.div
            key={`eyebrow-${slideIdx}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-3"
          >
            <span className="h-px w-8 bg-[#C4A46A]" />
            <span className="text-xs uppercase tracking-[0.26em] text-[#C4A46A] font-medium">
              {current.eyebrow}
            </span>
          </motion.div>

          <motion.h1
            key={`title-${slideIdx}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-5xl sm:text-6xl lg:text-7xl text-[#F2EFE7] leading-[1.02] tracking-tight"
          >
            {current.headlineStart}{" "}
            <span className="italic text-[#E6E0D3] font-normal block sm:inline">
              {current.headlineItalic}
            </span>
          </motion.h1>

          <motion.p
            key={`sub-${slideIdx}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="text-base sm:text-lg text-[#E6E0D3]/90 max-w-xl leading-relaxed"
          >
            {current.subtitle}
          </motion.p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <Link
              href="/booking"
              className="inline-flex items-center gap-3 rounded-full bg-[#F2EFE7] text-[#162219] pl-6 pr-2.5 py-2.5 text-sm font-semibold hover:bg-[#C4A46A] transition shadow-lg"
            >
              Book Your Stay
              <span className="w-8 h-8 rounded-full bg-[#162219] text-[#F2EFE7] flex items-center justify-center">
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
            <Link
              href="/#rooms"
              className="inline-flex items-center gap-2 rounded-full border border-[#F2EFE7]/30 bg-[#162219]/40 backdrop-blur-sm px-6 py-3 text-sm text-[#F2EFE7] hover:border-[#F2EFE7] transition"
            >
              Explore Rooms
            </Link>
          </div>

          <div className="flex items-center gap-2.5 pt-2">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.src}
                type="button"
                onClick={() => setSlideIdx(idx)}
                aria-label={`Show slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === slideIdx
                    ? "w-8 bg-[#C4A46A]"
                    : "w-2.5 bg-[#F2EFE7]/35 hover:bg-[#F2EFE7]/70"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="hidden lg:flex flex-col items-end gap-6">
          <RotatingStamp />
          <a
            href="#sanctuary"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#E6E0D3]/80 hover:text-[#C4A46A] transition"
          >
            Scroll down
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
