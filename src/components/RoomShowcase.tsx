"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Users,
  Maximize2,
} from "lucide-react";
import { ROOMS, type Room } from "@/data/resort";
import { Reveal } from "@/components/MotionPrimitives";

type Filter = "All" | "Family rooms" | "Double rooms";

function RoomCard({ room, index }: { room: Room; index: number }) {
  const [idx, setIdx] = useState(0);
  const total = room.images.length;
  const discountPct = Math.round(
    ((room.originalPriceLkr - room.priceLkr) / room.originalPriceLkr) * 100
  );

  const prev = () => setIdx((i) => (i - 1 + total) % total);
  const next = () => setIdx((i) => (i + 1) % total);

  return (
    <Reveal delay={index * 0.08}>
      <article className="group rounded-3xl bg-[#1F2D23]/90 border border-[#F2EFE7]/10 border-t-[#F2EFE7]/20 overflow-hidden flex flex-col hover:border-[#C4A46A]/45 transition-all duration-300 hover:-translate-y-1 shadow-xl">
        {/* Main Photo with Smooth Crossfade */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#111A14]">
          <AnimatePresence mode="wait">
            <motion.div
              key={room.images[idx]}
              initial={{ opacity: 0.4, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.4 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-0"
            >
              <Image
                src={room.images[idx]}
                alt={`${room.name} photo ${idx + 1}`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>

          <div className="absolute inset-0 bg-gradient-to-t from-[#111A14]/80 via-transparent to-[#111A14]/25 pointer-events-none" />

          <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
            <span className="rounded-full bg-[#162219]/85 backdrop-blur-md border border-[#F2EFE7]/15 px-3.5 py-1 text-[11px] uppercase tracking-[0.16em] text-[#F2EFE7]">
              {room.category}
            </span>
            {discountPct > 0 && (
              <span className="rounded-full bg-[#C4A46A] text-[#111A14] px-3 py-1 text-[11px] font-semibold">
                Save {discountPct}%
              </span>
            )}
          </div>

          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
            <span className="text-xs text-[#F2EFE7]/90 bg-[#162219]/80 backdrop-blur-md px-3 py-1 rounded-full border border-[#F2EFE7]/10">
              {idx + 1} / {total}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous photo"
                className="w-8 h-8 rounded-full bg-[#162219]/85 text-[#F2EFE7] hover:bg-[#F2EFE7] hover:text-[#162219] flex items-center justify-center transition"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next photo"
                className="w-8 h-8 rounded-full bg-[#162219]/85 text-[#F2EFE7] hover:bg-[#F2EFE7] hover:text-[#162219] flex items-center justify-center transition"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Thumbnail Strip */}
        <div className="px-5 pt-4 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {room.images.map((thumb, tIdx) => (
            <button
              key={thumb}
              type="button"
              onClick={() => setIdx(tIdx)}
              aria-label={`View photo ${tIdx + 1}`}
              className={`relative w-12 h-10 rounded-lg overflow-hidden shrink-0 border transition ${
                tIdx === idx
                  ? "border-[#C4A46A] ring-1 ring-[#C4A46A] opacity-100"
                  : "border-[#F2EFE7]/10 opacity-55 hover:opacity-90"
              }`}
            >
              <Image
                src={thumb}
                alt=""
                fill
                sizes="48px"
                className="object-cover"
              />
            </button>
          ))}
        </div>

        <div className="p-6 sm:p-7 pt-4 flex-1 flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#F2EFE7] leading-snug">
                  {room.name}
                </h3>
                <p className="text-xs text-[#8FA38B] mt-1">
                  {room.view} · {room.beds}
                </p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-xs line-through text-[#8FA38B]">
                  LKR {room.originalPriceLkr.toLocaleString()}
                </p>
                <p className="text-lg font-semibold text-[#C4A46A]">
                  LKR {room.priceLkr.toLocaleString()}
                </p>
                <p className="text-[11px] text-[#B5BEB4]">per night</p>
              </div>
            </div>

            <p className="text-sm text-[#B5BEB4] leading-relaxed">{room.shortNote}</p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1 text-xs text-[#F2EFE7]/85">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#162219] px-3 py-1 border border-[#F2EFE7]/10">
                <Users className="w-3.5 h-3.5 text-[#C4A46A]" />
                Up to {room.maxGuests} guests
              </span>
              {room.sizeSqm && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#162219] px-3 py-1 border border-[#F2EFE7]/10">
                  <Maximize2 className="w-3.5 h-3.5 text-[#C4A46A]" />
                  {room.sizeSqm} m²
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {room.features.map((feat) => (
                <span
                  key={feat}
                  className="text-[11px] text-[#B5BEB4] bg-[#162219]/65 px-2.5 py-1 rounded-md"
                >
                  {feat}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-[#F2EFE7]/10 flex items-center justify-between">
            <span className="text-xs text-[#8FA38B]">{room.view}</span>
            <Link
              href={`/booking?room=${room.slug}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#F2EFE7] text-[#162219] px-5 py-2.5 text-xs font-semibold hover:bg-[#C4A46A] hover:text-[#111A14] transition"
            >
              Book Room
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function RoomShowcase() {
  const [filter, setFilter] = useState<Filter>("All");

  const filtered =
    filter === "All" ? ROOMS : ROOMS.filter((room) => room.category === filter);

  return (
    <section
      id="rooms"
      className="relative py-20 sm:py-28 bg-[#162219] overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-[520px] h-[520px] bg-[radial-gradient(circle,rgba(196,164,106,0.08),transparent_65%)] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <Reveal className="space-y-3 max-w-xl">
            <p className="text-xs uppercase tracking-[0.22em] text-[#C4A46A]">
              02 · Rooms &amp; Cabanas
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#F2EFE7] leading-[1.08]">
              Timber stays built for{" "}
              <span className="italic text-[#8FA38B]">quiet rest.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#B5BEB4] leading-relaxed">
              Four private rooms and A-frame cabanas overlooking the garden and lake.
              Continental breakfast is included with every stay.
            </p>
          </Reveal>

          <div className="inline-flex rounded-full bg-[#1F2D23] p-1 border border-[#F2EFE7]/10 self-start">
            {(["All", "Family rooms", "Double rooms"] as Filter[]).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className="relative px-4 py-2 rounded-full text-xs font-medium transition"
              >
                {filter === tab && (
                  <motion.span
                    layoutId="room-filter-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#F2EFE7]"
                  />
                )}
                <span
                  className={`relative z-10 ${
                    filter === tab
                      ? "text-[#162219]"
                      : "text-[#B5BEB4] hover:text-[#F2EFE7]"
                  }`}
                >
                  {tab}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {filtered.map((room, i) => (
            <RoomCard key={room.slug} room={room} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
