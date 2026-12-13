"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus, Minus } from "lucide-react";
import { FAQS } from "@/data/resort";
import { Reveal } from "@/components/MotionPrimitives";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 sm:py-28 bg-[#162219]">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-12">
        <Reveal className="space-y-3 text-center">
          <p className="text-xs uppercase tracking-[0.22em] text-[#C4A46A]">
            06 · Good to Know
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-[#F2EFE7] leading-[1.08]">
            Frequently asked{" "}
            <span className="italic text-[#8FA38B]">questions.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#B5BEB4] max-w-xl mx-auto">
            Everything about arrival times, airport transfers, meals, and house
            policies before you book.
          </p>
        </Reveal>

        <div className="divide-y divide-[#F2EFE7]/12 border-y border-[#F2EFE7]/12">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-left group"
                >
                  <span className="font-serif text-xl sm:text-2xl text-[#F2EFE7] group-hover:text-[#C4A46A] transition-colors">
                    {item.question}
                  </span>
                  <span className="w-8 h-8 rounded-full border border-[#F2EFE7]/20 flex items-center justify-center text-[#C4A46A] shrink-0 group-hover:border-[#C4A46A] transition">
                    {isOpen ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3 pr-10 text-sm text-[#B5BEB4] leading-relaxed">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
