"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Compass, MapPin, Plane, Trees, Landmark } from "lucide-react";
import { RESORT } from "@/data/resort";
import { Reveal } from "@/components/MotionPrimitives";

type TourismCategory = "All" | "Wildlife & Lakes" | "Culture & Coast" | "Airports";

interface Destination {
  name: string;
  distance: string;
  category: Exclude<TourismCategory, "All">;
  note: string;
  image: string;
}

const DESTINATIONS: Destination[] = [
  {
    name: "Bundala National Park",
    distance: "0 m",
    category: "Wildlife & Lakes",
    note: "UNESCO wetland biosphere beside the resort — flamingos, painted storks, and coastal lagoons.",
    image: "/images/destinations/bundala.jpg",
  },
  {
    name: "Pallemalala Wewa (Lake)",
    distance: "1.2 km",
    category: "Wildlife & Lakes",
    note: "Quiet freshwater tank ideal for sunset walks and birdwatching.",
    image: "/images/booking/nature/928555119.jpg",
  },
  {
    name: "Yala National Park",
    distance: "7 km",
    category: "Wildlife & Lakes",
    note: "Sri Lanka's premier leopard, elephant, and sloth bear sanctuary.",
    image: "/images/destinations/yala.jpg",
  },
  {
    name: "Wirawila – Tissa Sanctuary",
    distance: "14 km",
    category: "Wildlife & Lakes",
    note: "Scenic lakeside birding corridor linking Bundala and Tissamaharama.",
    image: "/images/destinations/wirawila-tissa.jpg",
  },
  {
    name: "Hambantota Beach & Parks",
    distance: "11 km",
    category: "Culture & Coast",
    note: "Breezy southern coastline, beach park, and open ocean promenade.",
    image: "/images/destinations/hambantota-beach.jpg",
  },
  {
    name: "Tissamaharama",
    distance: "15 km",
    category: "Culture & Coast",
    note: "Historic southern town, ancient stupa, and lakeside cafes.",
    image: "/images/destinations/tissamaharama.jpg",
  },
  {
    name: "Mirijjawila Botanical Garden",
    distance: "17 km",
    category: "Culture & Coast",
    note: "Expansive dry-zone botanical gardens and shaded walking paths.",
    image: "/images/destinations/mirijjawila.jpg",
  },
  {
    name: "Weerawila Airport",
    distance: "9 km",
    category: "Airports",
    note: "Nearest domestic airstrip — complimentary resort pickup available.",
    image: "/images/destinations/weerawila-airport.jpg",
  },
  {
    name: "Mattala Rajapaksa Int'l Airport",
    distance: "32 km",
    category: "Airports",
    note: "Southern international gateway with free airport shuttle service.",
    image: "/images/destinations/mattala-airport.jpg",
  },
];

const TABS: TourismCategory[] = [
  "All",
  "Wildlife & Lakes",
  "Culture & Coast",
  "Airports",
];

export function TourismExplorer() {
  const [tab, setTab] = useState<TourismCategory>("All");

  const items =
    tab === "All"
      ? DESTINATIONS
      : DESTINATIONS.filter((d) => d.category === tab);

  return (
    <section id="location" className="py-20 sm:py-28 bg-[#F2EFE7] text-[#162219]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <Reveal className="space-y-3 max-w-2xl">
            <p className="text-xs uppercase tracking-[0.22em] text-[#4A584D] font-medium">
              05 · Location &amp; Tourism Guide
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl leading-[1.08]">
              Explore Bundala{" "}
              <span className="italic font-normal text-[#3B4E3F]">
                &amp; the southern wilds.
              </span>
            </h2>
            <p className="text-sm text-[#4A584D] leading-relaxed">
              {RESORT.address}
            </p>
          </Reveal>

          <div className="flex flex-wrap gap-2">
            {TABS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition ${
                  tab === t
                    ? "bg-[#162219] text-[#F2EFE7]"
                    : "bg-[#E6E0D3] text-[#2A3D30] hover:bg-[#162219]/10"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Destination Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {items.map((place) => (
              <div
                key={place.name}
                className="group rounded-2xl bg-[#E6E0D3]/60 border border-[#162219]/10 overflow-hidden hover:border-[#162219]/30 transition flex flex-col"
              >
                <div className="relative h-36 w-full overflow-hidden">
                  <Image
                    src={place.image}
                    alt={place.name}
                    fill
                    sizes="(max-width: 640px) 100vw, 30vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 right-3 rounded-full bg-[#162219]/85 text-[#F2EFE7] px-3 py-1 text-xs font-semibold">
                    {place.distance}
                  </span>
                </div>
                <div className="p-4 space-y-1.5 flex-1">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#4A584D] flex items-center gap-1.5">
                    {place.category === "Wildlife & Lakes" ? (
                      <Trees className="w-3 h-3" />
                    ) : place.category === "Airports" ? (
                      <Plane className="w-3 h-3" />
                    ) : (
                      <Landmark className="w-3 h-3" />
                    )}
                    {place.category}
                  </p>
                  <h3 className="font-serif text-xl text-[#162219] font-medium">
                    {place.name}
                  </h3>
                  <p className="text-xs text-[#4A584D] leading-relaxed">
                    {place.note}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Sticky Google Map + Directions */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
            <div className="rounded-3xl overflow-hidden border border-[#162219]/15 shadow-xl bg-[#E6E0D3] h-[360px] sm:h-[420px]">
              <iframe
                title="Ruhunumaya Nature Resorts Location Map"
                src={`https://maps.google.com/maps?q=${RESORT.coordinates.lat},${RESORT.coordinates.lng}&z=13&output=embed`}
                className="w-full h-full border-0"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="rounded-2xl bg-[#162219] text-[#F2EFE7] p-5 space-y-4">
              <div className="space-y-1">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#C4A46A]">
                  Getting Here
                </p>
                <p className="text-xs text-[#B5BEB4] leading-relaxed">
                  GPS {RESORT.coordinates.lat}, {RESORT.coordinates.lng} · Free
                  on-site parking and complimentary airport shuttle from Weerawila
                  &amp; Mattala.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={RESORT.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#F2EFE7] text-[#162219] px-4 py-2 text-xs font-semibold hover:bg-[#C4A46A] transition"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  Open Google Maps
                </a>
                <Link
                  href="/booking"
                  className="inline-flex items-center gap-2 rounded-full border border-[#F2EFE7]/25 px-4 py-2 text-xs font-semibold text-[#F2EFE7] hover:border-[#F2EFE7] transition"
                >
                  <Compass className="w-3.5 h-3.5 text-[#C4A46A]" />
                  Plan Your Stay
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
