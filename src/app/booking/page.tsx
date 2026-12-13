"use client";

import Image from "next/image";
import Link from "next/link";
import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  Check,
  Clock,
  Copy,
  MessageCircle,
  Plane,
  ShieldCheck,
  Users,
} from "lucide-react";
import { DateRangeCalendar } from "@/components/DateRangeCalendar";
import { HOUSE_RULES, RESORT, ROOMS } from "@/data/resort";

const MEAL_PLANS = [
  "Continental Breakfast (Included)",
  "Vegetarian Breakfast",
  "Full English / Irish Breakfast",
  "Sri Lankan Traditional Breakfast",
];

function formatDate(d: Date | null): string {
  if (!d) return "Select date";
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function BookingContent() {
  const searchParams = useSearchParams();
  const initialSlug = searchParams.get("room");
  const defaultRoom =
    ROOMS.find((r) => r.slug === initialSlug)?.slug ?? ROOMS[0].slug;

  const [selectedSlug, setSelectedSlug] = useState(defaultRoom);
  const [checkIn, setCheckIn] = useState<Date | null>(null);
  const [checkOut, setCheckOut] = useState<Date | null>(null);

  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [mealPlan, setMealPlan] = useState(MEAL_PLANS[0]);
  const [airportShuttle, setAirportShuttle] = useState(false);

  const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [copied, setCopied] = useState(false);

  const room = useMemo(
    () => ROOMS.find((r) => r.slug === selectedSlug) ?? ROOMS[0],
    [selectedSlug]
  );

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const diff = checkOut.getTime() - checkIn.getTime();
    return Math.max(0, Math.round(diff / (1000 * 60 * 60 * 24)));
  }, [checkIn, checkOut]);

  const totalLkr = nights * room.priceLkr;
  const totalSavings = nights * (room.originalPriceLkr - room.priceLkr);

  const bookingSummaryText = [
    `Hello Ruhunumaya Nature Resorts,`,
    `I would like to request a reservation:`,
    ``,
    `• Room: ${room.name}`,
    `• Check-in: ${formatDate(checkIn)} (1:30 PM – 10:00 PM)`,
    `• Check-out: ${formatDate(checkOut)} (8:00 AM – 11:00 AM)`,
    `• Nights: ${nights}`,
    `• Guests: ${adults} Adults${children > 0 ? `, ${children} Children` : ""}`,
    `• Breakfast: ${mealPlan}`,
    `• Free Airport Shuttle: ${airportShuttle ? "Yes, please" : "Not needed"}`,
    `• Estimated Total: LKR ${totalLkr.toLocaleString()} (Pay at property)`,
    ``,
    `Guest Name: ${guestName || "—"}`,
    `Phone / WhatsApp: ${guestPhone || "—"}`,
    `Email: ${guestEmail || "—"}`,
    notes ? `Notes: ${notes}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappUrl = `https://wa.me/${RESORT.whatsappNumber}?text=${encodeURIComponent(
    bookingSummaryText
  )}`;

  const canConfirm = nights > 0 && guestName.trim().length > 0 && guestPhone.trim().length > 0;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(bookingSummaryText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#162219] pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
        <div className="space-y-3 max-w-2xl">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#8FA38B] hover:text-[#F2EFE7] transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Home
          </Link>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#F2EFE7] leading-tight">
            Reserve your{" "}
            <span className="italic text-[#8FA38B]">stay.</span>
          </h1>
          <p className="text-sm sm:text-base text-[#B5BEB4]">
            Choose your dates and preferred cabana below. No prepayment is needed — you
            pay directly at the property upon arrival.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN: Calendar, Room Picker, Guest Form */}
          <div className="lg:col-span-8 space-y-8">
            {/* Step 1: Modern Range Calendar */}
            <DateRangeCalendar
              checkIn={checkIn}
              checkOut={checkOut}
              onChange={(start, end) => {
                setCheckIn(start);
                setCheckOut(end);
              }}
            />

            {/* Step 2: Select Room */}
            <div className="rounded-3xl bg-[#1F2D23] border border-[#F2EFE7]/10 p-5 sm:p-7 space-y-5">
              <div className="flex items-center justify-between">
                <p className="text-xs uppercase tracking-[0.2em] text-[#C4A46A]">
                  Choose Your Room
                </p>
                <span className="text-xs text-[#8FA38B]">Breakfast included</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ROOMS.map((item) => {
                  const active = item.slug === room.slug;
                  return (
                    <button
                      key={item.slug}
                      type="button"
                      onClick={() => setSelectedSlug(item.slug)}
                      className={`text-left rounded-2xl p-4 border transition flex gap-4 items-center ${
                        active
                          ? "bg-[#2A3D30] border-[#C4A46A] ring-1 ring-[#C4A46A]"
                          : "bg-[#162219]/70 border-[#F2EFE7]/10 hover:border-[#F2EFE7]/30"
                      }`}
                    >
                      <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0">
                        <Image
                          src={item.images[0]}
                          alt={item.name}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1 space-y-1">
                        <p className="font-serif text-lg text-[#F2EFE7] leading-snug">
                          {item.name}
                        </p>
                        <p className="text-xs text-[#8FA38B]">
                          Up to {item.maxGuests} guests · {item.view}
                        </p>
                        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 pt-0.5">
                          <span className="text-sm font-semibold text-[#C4A46A] whitespace-nowrap">
                            LKR {item.priceLkr.toLocaleString()}
                          </span>
                          <span className="text-[11px] line-through text-[#8FA38B] whitespace-nowrap">
                            LKR {item.originalPriceLkr.toLocaleString()}
                          </span>
                          <span className="text-[11px] text-[#B5BEB4] whitespace-nowrap">/ night</span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Guest Details */}
            <div className="rounded-3xl bg-[#1F2D23] border border-[#F2EFE7]/10 p-5 sm:p-7 space-y-6">
              <p className="text-xs uppercase tracking-[0.2em] text-[#C4A46A]">
                Guest Details &amp; Preferences
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="space-y-1.5 text-xs text-[#B5BEB4]">
                  <span>Full Name *</span>
                  <input
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="e.g. Kasun Perera"
                    className="w-full rounded-xl bg-[#162219] border border-[#F2EFE7]/15 px-4 py-3 text-sm text-[#F2EFE7] placeholder:text-[#8FA38B]/50 focus:outline-none focus:border-[#C4A46A]"
                  />
                </label>

                <label className="space-y-1.5 text-xs text-[#B5BEB4]">
                  <span>Phone / WhatsApp *</span>
                  <input
                    type="tel"
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    placeholder="e.g. +94 77 123 4567"
                    className="w-full rounded-xl bg-[#162219] border border-[#F2EFE7]/15 px-4 py-3 text-sm text-[#F2EFE7] placeholder:text-[#8FA38B]/50 focus:outline-none focus:border-[#C4A46A]"
                  />
                </label>

                <label className="space-y-1.5 text-xs text-[#B5BEB4]">
                  <span>Email (Optional)</span>
                  <input
                    type="email"
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl bg-[#162219] border border-[#F2EFE7]/15 px-4 py-3 text-sm text-[#F2EFE7] placeholder:text-[#8FA38B]/50 focus:outline-none focus:border-[#C4A46A]"
                  />
                </label>

                <label className="space-y-1.5 text-xs text-[#B5BEB4]">
                  <span>Breakfast Preference</span>
                  <select
                    value={mealPlan}
                    onChange={(e) => setMealPlan(e.target.value)}
                    className="w-full rounded-xl bg-[#162219] border border-[#F2EFE7]/15 px-4 py-3 text-sm text-[#F2EFE7] focus:outline-none focus:border-[#C4A46A]"
                  >
                    {MEAL_PLANS.map((plan) => (
                      <option key={plan} value={plan}>
                        {plan}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="space-y-1.5 text-xs text-[#B5BEB4]">
                  <span>Adults</span>
                  <select
                    value={adults}
                    onChange={(e) => setAdults(Number(e.target.value))}
                    className="w-full rounded-xl bg-[#162219] border border-[#F2EFE7]/15 px-4 py-3 text-sm text-[#F2EFE7] focus:outline-none focus:border-[#C4A46A]"
                  >
                    {Array.from({ length: room.maxGuests }, (_, i) => i + 1).map(
                      (n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? "Adult" : "Adults"}
                        </option>
                      )
                    )}
                  </select>
                </label>

                <label className="space-y-1.5 text-xs text-[#B5BEB4]">
                  <span>Children</span>
                  <select
                    value={children}
                    onChange={(e) => setChildren(Number(e.target.value))}
                    className="w-full rounded-xl bg-[#162219] border border-[#F2EFE7]/15 px-4 py-3 text-sm text-[#F2EFE7] focus:outline-none focus:border-[#C4A46A]"
                  >
                    {[0, 1, 2, 3].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? "Child" : "Children"}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="flex items-center gap-3 rounded-2xl bg-[#162219]/70 border border-[#F2EFE7]/10 p-4 cursor-pointer">
                <input
                  type="checkbox"
                  checked={airportShuttle}
                  onChange={(e) => setAirportShuttle(e.target.checked)}
                  className="w-4 h-4 accent-[#C4A46A]"
                />
                <Plane className="w-4 h-4 text-[#C4A46A] shrink-0" />
                <span className="text-xs sm:text-sm text-[#F2EFE7]">
                  Request free airport shuttle service (Weerawila / Mattala)
                </span>
              </label>

              <label className="block space-y-1.5 text-xs text-[#B5BEB4]">
                <span>Special Requests (Safari jeep, early check-in, dietary notes)</span>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Let us know if you'd like us to arrange a Bundala or Yala safari..."
                  className="w-full rounded-xl bg-[#162219] border border-[#F2EFE7]/15 px-4 py-3 text-sm text-[#F2EFE7] placeholder:text-[#8FA38B]/50 focus:outline-none focus:border-[#C4A46A]"
                />
              </label>
            </div>
          </div>

          {/* RIGHT COLUMN: Sticky Summary & Rules */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <div className="rounded-3xl bg-[#F2EFE7] text-[#162219] p-6 sm:p-7 space-y-6">
              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16 rounded-2xl overflow-hidden shrink-0">
                  <Image
                    src={room.images[0]}
                    alt={room.name}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#4A584D]">
                    {room.category}
                  </p>
                  <h2 className="font-serif text-2xl leading-tight">{room.name}</h2>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 rounded-2xl bg-[#E6E0D3]/70 p-4 text-xs">
                <div>
                  <p className="text-[#4A584D] flex items-center gap-1">
                    <CalendarDays className="w-3.5 h-3.5" />
                    Check-in
                  </p>
                  <p className="font-semibold text-[#162219] mt-1">
                    {formatDate(checkIn)}
                  </p>
                  <p className="text-[11px] text-[#4A584D] mt-0.5">1:30 PM – 10:00 PM</p>
                </div>
                <div className="border-l border-[#162219]/10 pl-3">
                  <p className="text-[#4A584D] flex items-center gap-1">
                    <CalendarDays className="w-3.5 h-3.5" />
                    Check-out
                  </p>
                  <p className="font-semibold text-[#162219] mt-1">
                    {formatDate(checkOut)}
                  </p>
                  <p className="text-[11px] text-[#4A584D] mt-0.5">8:00 AM – 11:00 AM</p>
                </div>
              </div>

              <div className="space-y-2.5 text-sm border-y border-[#162219]/10 py-4">
                <div className="flex justify-between">
                  <span className="text-[#4A584D]">
                    LKR {room.priceLkr.toLocaleString()} × {nights}{" "}
                    {nights === 1 ? "night" : "nights"}
                  </span>
                  <span className="font-medium">
                    LKR {totalLkr.toLocaleString()}
                  </span>
                </div>
                {totalSavings > 0 && (
                  <div className="flex justify-between text-xs text-[#2A3D30]">
                    <span>Direct offer savings</span>
                    <span>− LKR {totalSavings.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between text-xs text-[#4A584D]">
                  <span className="flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5" />
                    Guests
                  </span>
                  <span>
                    {adults} Adults{children > 0 ? `, ${children} Children` : ""}
                  </span>
                </div>
                <div className="flex justify-between items-baseline pt-2 border-t border-[#162219]/10">
                  <span className="font-serif text-xl">Estimated Total</span>
                  <span className="font-serif text-2xl font-semibold">
                    LKR {totalLkr.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                {canConfirm ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#162219] text-[#F2EFE7] px-5 py-3.5 text-sm font-semibold hover:bg-[#2A3D30] transition"
                  >
                    <MessageCircle className="w-4 h-4 text-[#C4A46A]" />
                    Confirm via WhatsApp
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#162219]/30 text-[#162219]/60 px-5 py-3.5 text-sm font-semibold cursor-not-allowed"
                  >
                    Select dates &amp; enter name/phone
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleCopy}
                  disabled={nights === 0}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#162219]/25 px-5 py-2.5 text-xs font-medium text-[#162219] hover:border-[#162219] disabled:opacity-40 transition"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      Summary Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy Booking Summary
                    </>
                  )}
                </button>

                <p className="text-[11px] text-center text-[#4A584D]">
                  {HOUSE_RULES.payment}
                </p>
              </div>
            </div>

            <div className="rounded-3xl bg-[#1F2D23] border border-[#F2EFE7]/10 p-6 space-y-3 text-xs text-[#B5BEB4]">
              <div className="flex items-center gap-2 text-[#F2EFE7] font-medium">
                <ShieldCheck className="w-4 h-4 text-[#C4A46A]" />
                <span>Booking Notes</span>
              </div>
              <p className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#8FA38B] shrink-0" />
                <span>24-hour front desk · {RESORT.phone}</span>
              </p>
              <p>• {HOUSE_RULES.cancellation}</p>
              <p>• {HOUSE_RULES.pets} · {HOUSE_RULES.smoking}</p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#162219] pt-32 px-8 text-center text-sm text-[#8FA38B]">
          Loading reservation calendar...
        </div>
      }
    >
      <BookingContent />
    </Suspense>
  );
}
