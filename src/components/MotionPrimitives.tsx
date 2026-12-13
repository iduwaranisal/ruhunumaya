"use client";

import Image from "next/image";
import { motion } from "motion/react";
import type { ReactNode } from "react";
import { RESORT } from "@/data/resort";

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function RotatingStamp() {
  return (
    <div className="relative w-28 h-28 flex items-center justify-center select-none">
      <svg
        viewBox="0 0 120 120"
        className="w-full h-full animate-spin-slow text-[#C4A46A]"
      >
        <defs>
          <path
            id="stampCircle"
            d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
          />
        </defs>
        <text className="fill-current text-[9.5px] uppercase tracking-[0.26em] font-medium">
          <textPath href="#stampCircle" startOffset="0%">
            RUHUNUMAYA • BUNDALA • SRI LANKA •
          </textPath>
        </text>
      </svg>
      <div className="absolute w-14 h-14 rounded-full overflow-hidden ring-1 ring-[#C4A46A]/60 shadow-lg">
        <Image
          src={RESORT.logo}
          alt={RESORT.name}
          fill
          sizes="56px"
          className="object-cover"
        />
      </div>
    </div>
  );
}

const MARQUEE_ITEMS = [
  "Bundala Wetlands",
  "Timber A-Frame Cabanas",
  "Pallemalala Lagoon",
  "Dawn Birdsong",
  "Firelit Garden Nights",
  "Southern Sri Lanka",
];

export function AmbientMarquee() {
  return (
    <div className="relative overflow-hidden bg-[#111A14] border-y border-[#F2EFE7]/10 py-3.5">
      <div className="flex w-max animate-marquee">
        {[0, 1].map((loop) => (
          <div key={loop} className="flex items-center gap-8 pr-8">
            {MARQUEE_ITEMS.map((item) => (
              <span
                key={`${loop}-${item}`}
                className="inline-flex items-center gap-8 text-xs uppercase tracking-[0.22em] text-[#B5BEB4] whitespace-nowrap"
              >
                <span>{item}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#C4A46A]" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
