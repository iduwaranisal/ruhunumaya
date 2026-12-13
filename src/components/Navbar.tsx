"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { RESORT } from "@/data/resort";

const NAV_LINKS = [
  { href: "/#sanctuary", label: "Sanctuary" },
  { href: "/#rooms", label: "Rooms" },
  { href: "/#experiences", label: "Experiences" },
  { href: "/gallery", label: "Gallery" },
  { href: "/#location", label: "Location" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#162219]/88 backdrop-blur-xl border-b border-[#F2EFE7]/12 shadow-xl"
          : "bg-gradient-to-b from-[#162219]/75 to-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-18 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 rounded-full overflow-hidden ring-1 ring-[#C4A46A]/60 group-hover:ring-[#C4A46A] transition">
            <Image
              src={RESORT.logo}
              alt={RESORT.name}
              fill
              sizes="40px"
              className="object-cover"
            />
          </div>
          <div className="leading-tight">
            <span className="font-serif text-xl tracking-wide text-[#F2EFE7] block">
              {RESORT.shortName}
            </span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#C4A46A] block">
              Nature Resorts
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="relative text-sm text-[#F2EFE7]/85 hover:text-[#F2EFE7] transition-colors tracking-wide after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-[#C4A46A] hover:after:w-full after:transition-all after:duration-300"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/booking"
            className="inline-flex items-center gap-2 rounded-full bg-[#F2EFE7] text-[#162219] px-5 py-2.5 text-sm font-semibold hover:bg-[#C4A46A] transition shadow-md"
          >
            Book a Stay
            <span className="w-5 h-5 rounded-full bg-[#162219] text-[#F2EFE7] flex items-center justify-center">
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation"
          className="md:hidden p-2 rounded-full border border-[#F2EFE7]/25 bg-[#162219]/60 text-[#F2EFE7]"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-[#162219]/95 backdrop-blur-xl border-t border-[#F2EFE7]/10 px-6 py-6 space-y-4">
          <div className="flex flex-col space-y-3">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-base text-[#F2EFE7]/90 hover:text-[#C4A46A] py-1"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <Link
            href="/booking"
            onClick={() => setOpen(false)}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F2EFE7] text-[#162219] px-5 py-3 text-sm font-semibold"
          >
            Book a Stay
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </header>
  );
}
