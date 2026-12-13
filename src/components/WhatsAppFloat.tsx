"use client";

import { MessageCircle } from "lucide-react";
import { RESORT } from "@/data/resort";

export function WhatsAppFloat() {
  return (
    <a
      href={`https://wa.me/${RESORT.whatsappNumber}?text=${encodeURIComponent(
        "Hello Ruhunumaya Nature Resorts, I would like to inquire about a stay."
      )}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#1F2D23]/95 backdrop-blur-md border border-[#C4A46A]/50 text-[#F2EFE7] px-4 py-3 text-xs font-semibold shadow-2xl hover:bg-[#C4A46A] hover:text-[#111A14] transition-all group"
    >
      <MessageCircle className="w-4 h-4 text-[#C4A46A] group-hover:text-[#111A14] transition" />
      <span className="hidden sm:inline">WhatsApp Concierge</span>
    </a>
  );
}
