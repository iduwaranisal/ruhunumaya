import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { RESORT } from "@/data/resort";

export function Footer() {
  return (
    <footer className="bg-[#111A14] text-[#F2EFE7] border-t border-[#F2EFE7]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-5 space-y-5">
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 rounded-full overflow-hidden ring-1 ring-[#C4A46A]/50">
              <Image
                src={RESORT.logo}
                alt={RESORT.name}
                fill
                sizes="48px"
                className="object-cover"
              />
            </div>
            <div>
              <p className="font-serif text-2xl text-[#F2EFE7]">{RESORT.name}</p>
              <p className="text-xs uppercase tracking-[0.2em] text-[#8FA38B]">
                {RESORT.tagline}
              </p>
            </div>
          </div>
          <p className="text-sm text-[#B5BEB4] max-w-md leading-relaxed">
            A quiet lakefront stay beside Bundala National Park. Wooden cabanas,
            home-cooked meals, and unhurried days close to Sri Lanka&apos;s southern wilds.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href={`https://wa.me/${RESORT.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[#F2EFE7]/20 px-4 py-2 text-xs text-[#F2EFE7] hover:border-[#C4A46A] hover:text-[#C4A46A] transition"
            >
              WhatsApp Us
            </a>
            <a
              href={RESORT.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[#F2EFE7]/20 px-4 py-2 text-xs text-[#F2EFE7] hover:border-[#C4A46A] hover:text-[#C4A46A] transition"
            >
              Google Maps
            </a>
          </div>
        </div>

        <div className="md:col-span-3 space-y-3">
          <p className="text-xs uppercase tracking-[0.2em] text-[#8FA38B]">Explore</p>
          <ul className="space-y-2.5 text-sm text-[#B5BEB4]">
            <li>
              <Link href="/#sanctuary" className="hover:text-[#F2EFE7] transition">
                The Sanctuary
              </Link>
            </li>
            <li>
              <Link href="/#rooms" className="hover:text-[#F2EFE7] transition">
                Rooms &amp; Cabanas
              </Link>
            </li>
            <li>
              <Link href="/#experiences" className="hover:text-[#F2EFE7] transition">
                Experiences
              </Link>
            </li>
            <li>
              <Link href="/gallery" className="hover:text-[#F2EFE7] transition">
                Photo Gallery
              </Link>
            </li>
            <li>
              <Link href="/booking" className="hover:text-[#F2EFE7] transition">
                Reserve a Room
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4 space-y-3">
          <p className="text-xs uppercase tracking-[0.2em] text-[#8FA38B]">Contact &amp; Hours</p>
          <ul className="space-y-3 text-sm text-[#B5BEB4]">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#C4A46A] shrink-0 mt-0.5" />
              <span>{RESORT.address}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#C4A46A] shrink-0" />
              <a href={`tel:${RESORT.phone}`} className="hover:text-[#F2EFE7] transition">
                {RESORT.phone}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#C4A46A] shrink-0" />
              <a href={`mailto:${RESORT.email}`} className="hover:text-[#F2EFE7] transition">
                {RESORT.email}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-[#C4A46A] shrink-0" />
              <span>{RESORT.hours} · 24-hour front desk</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#F2EFE7]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-5 pb-20 sm:pb-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#8FA38B] text-center sm:text-left">
          <p>© 2026 {RESORT.name}. All rights reserved.</p>
          <p>GPS: {RESORT.coordinates.lat}, {RESORT.coordinates.lng} · Bundala, Hambantota</p>
        </div>
      </div>
    </footer>
  );
}
