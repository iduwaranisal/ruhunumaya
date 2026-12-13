"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Sunrise, Coffee, Binoculars, Flame } from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";

const CHAPTERS = [
  {
    id: "dawn",
    time: "06:00 AM",
    label: "Dawn on the Water",
    icon: Sunrise,
    title: "Paddle out before the heat rises",
    description:
      "Step from the garden lawn onto calm backwaters framed by coconut palms. Glide out by kayak or boat as kingfishers and egrets cross the morning mist.",
    image: "/images/booking/lake-activities/928555120.jpg",
    tag: "Kayaking & Boat Rides",
  },
  {
    id: "morning",
    time: "08:30 AM",
    label: "Kitchen & Coffee",
    icon: Coffee,
    title: "Slow breakfasts on the porch",
    description:
      "Fresh seasonal fruit, juice, and warm pancakes alongside continental, full English/Irish, Sri Lankan, or vegetarian plates from our traditional kitchen.",
    image: "/images/booking/porch-view/930605441.jpg",
    tag: "Restaurant & Coffee Shop",
  },
  {
    id: "afternoon",
    time: "03:30 PM",
    label: "Safari Hour",
    icon: Binoculars,
    title: "Into the wetlands & scrubland",
    description:
      "Head straight into Bundala's coastal lagoons for flamingos and migratory birds, or set off toward Yala's elephant herds and leopard trails.",
    image: "/images/booking/wildlife/928556288.jpg",
    tag: "Bundala & Yala Trails",
  },
  {
    id: "evening",
    time: "07:30 PM",
    label: "Firelit Dusk",
    icon: Flame,
    title: "Dinner under lantern-lit palms",
    description:
      "Return to quiet timber cottages, Asian and vegetarian dinners, and warm conversation around the outdoor fireplace.",
    image: "/images/booking/exterior-night/928555089.jpg",
    tag: "Outdoor Fireplace & Dining",
  },
];

export function DayRhythm() {
  const [activeId, setActiveId] = useState(CHAPTERS[0].id);
  const current = CHAPTERS.find((c) => c.id === activeId) ?? CHAPTERS[0];

  return (
    <section className="py-20 sm:py-28 bg-[#1B2A20] border-y border-[#F2EFE7]/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <p className="text-xs uppercase tracking-[0.22em] text-[#C4A46A]">
              A Day at Ruhunumaya
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#F2EFE7] leading-[1.08]">
              From morning mist{" "}
              <span className="italic text-[#8FA38B]">to firelit dusk.</span>
            </h2>
          </div>
          <p className="text-sm text-[#B5BEB4] max-w-sm">
            How a typical day unfolds between the lake, the kitchen, and the
            surrounding parks.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Interactive Timeline Tabs */}
          <div className="lg:col-span-5 space-y-3">
            {CHAPTERS.map((chap) => {
              const Icon = chap.icon;
              const isActive = chap.id === activeId;
              return (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => setActiveId(chap.id)}
                  className={`w-full text-left rounded-2xl p-4 sm:p-5 border transition-all flex items-start gap-4 ${
                    isActive
                      ? "bg-[#162219] border-[#C4A46A] shadow-lg"
                      : "bg-[#162219]/40 border-[#F2EFE7]/10 hover:border-[#F2EFE7]/25"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition ${
                      isActive
                        ? "bg-[#C4A46A] text-[#111A14]"
                        : "bg-[#2A3D30] text-[#C4A46A]"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5">
                      <span className="text-[11px] uppercase tracking-[0.18em] text-[#C4A46A] font-medium">
                        {chap.time}
                      </span>
                      <span className="text-[11px] text-[#8FA38B]">· {chap.tag}</span>
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl text-[#F2EFE7]">
                      {chap.label}
                    </h3>
                    {isActive && (
                      <p className="text-xs sm:text-sm text-[#B5BEB4] leading-relaxed pt-1">
                        {chap.description}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Animated Visual Frame */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/11] rounded-3xl overflow-hidden border border-[#F2EFE7]/15 shadow-2xl bg-[#111A14]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.image}
                  initial={{ opacity: 0.3, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.3 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={current.image}
                    alt={current.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-[#111A14]/85 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#C4A46A]">
                  {current.time} · {current.tag}
                </p>
                <p className="font-serif text-2xl sm:text-3xl text-[#F2EFE7] mt-1">
                  {current.title}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
