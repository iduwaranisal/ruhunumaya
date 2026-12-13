"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";

interface DateRangeCalendarProps {
  checkIn: Date | null;
  checkOut: Date | null;
  onChange: (checkIn: Date | null, checkOut: Date | null) => void;
}

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function startOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function isSameDay(a: Date | null, b: Date | null): boolean {
  if (!a || !b) return false;
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function addMonths(d: Date, months: number): Date {
  return new Date(d.getFullYear(), d.getMonth() + months, 1);
}

export function DateRangeCalendar({
  checkIn,
  checkOut,
  onChange,
}: DateRangeCalendarProps) {
  const today = useMemo(() => startOfDay(new Date()), []);
  const [baseMonth, setBaseMonth] = useState<Date>(
    () => new Date(today.getFullYear(), today.getMonth(), 1)
  );
  const [hoverDate, setHoverDate] = useState<Date | null>(null);

  const canGoPrev =
    baseMonth.getFullYear() > today.getFullYear() ||
    (baseMonth.getFullYear() === today.getFullYear() &&
      baseMonth.getMonth() > today.getMonth());

  const monthsToRender = [baseMonth, addMonths(baseMonth, 1)];

  const handleDayClick = (day: Date) => {
    if (day < today) return;

    if (!checkIn || (checkIn && checkOut)) {
      onChange(day, null);
      return;
    }

    if (day <= checkIn) {
      onChange(day, null);
      return;
    }

    onChange(checkIn, day);
  };

  const renderMonth = (monthStart: Date) => {
    const year = monthStart.getFullYear();
    const month = monthStart.getMonth();
    const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7; // Mon=0
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const cells: (Date | null)[] = [
      ...Array.from({ length: firstWeekday }, () => null),
      ...Array.from({ length: daysInMonth }, (_, i) => new Date(year, month, i + 1)),
    ];

    const monthLabel = monthStart.toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    });

    const previewEnd = checkIn && !checkOut && hoverDate && hoverDate > checkIn ? hoverDate : checkOut;

    return (
      <div key={`${year}-${month}`} className="space-y-4">
        <p className="font-serif text-xl text-[#F2EFE7] text-center">{monthLabel}</p>

        <div className="grid grid-cols-7 gap-1 text-center">
          {WEEKDAYS.map((wd) => (
            <span
              key={wd}
              className="text-[11px] uppercase tracking-wider text-[#8FA38B] py-1"
            >
              {wd}
            </span>
          ))}

          {cells.map((day, i) => {
            if (!day) return <div key={`empty-${i}`} className="h-10" />;

            const isPast = day < today;
            const isStart = isSameDay(day, checkIn);
            const isEnd = isSameDay(day, checkOut);
            const inRange =
              checkIn &&
              previewEnd &&
              day > checkIn &&
              day < previewEnd;
            const isToday = isSameDay(day, today);

            return (
              <button
                key={day.toISOString()}
                type="button"
                disabled={isPast}
                onClick={() => handleDayClick(day)}
                onMouseEnter={() => setHoverDate(day)}
                onMouseLeave={() => setHoverDate(null)}
                className={`h-10 w-full text-xs sm:text-sm font-medium rounded-xl transition flex items-center justify-center relative ${
                  isPast
                    ? "text-[#8FA38B]/30 cursor-not-allowed"
                    : isStart || isEnd
                    ? "bg-[#C4A46A] text-[#111A14] font-semibold shadow-sm"
                    : inRange
                    ? "bg-[#C4A46A]/20 text-[#F2EFE7] rounded-none first:rounded-l-xl last:rounded-r-xl"
                    : "text-[#F2EFE7]/90 hover:bg-[#2A3D30]"
                }`}
              >
                {day.getDate()}
                {isToday && !isStart && !isEnd && (
                  <span className="absolute bottom-1 w-1 h-1 rounded-full bg-[#C4A46A]" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="rounded-3xl bg-[#1F2D23] border border-[#F2EFE7]/10 p-5 sm:p-7 space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#C4A46A]">
            Select Dates
          </p>
          <p className="text-xs text-[#B5BEB4] mt-0.5">
            {!checkIn
              ? "Click a date to set Check-in"
              : !checkOut
              ? "Now click your Check-out date"
              : "Check-in & Check-out selected"}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {(checkIn || checkOut) && (
            <button
              type="button"
              onClick={() => onChange(null, null)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#F2EFE7]/15 px-3 py-1.5 text-xs text-[#B5BEB4] hover:text-[#F2EFE7] transition"
            >
              <RotateCcw className="w-3 h-3" />
              Reset
            </button>
          )}
          <button
            type="button"
            disabled={!canGoPrev}
            onClick={() => setBaseMonth((m) => addMonths(m, -1))}
            aria-label="Previous month"
            className="w-9 h-9 rounded-full border border-[#F2EFE7]/15 flex items-center justify-center text-[#F2EFE7] disabled:opacity-30 hover:bg-[#2A3D30] transition"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setBaseMonth((m) => addMonths(m, 1))}
            aria-label="Next month"
            className="w-9 h-9 rounded-full border border-[#F2EFE7]/15 flex items-center justify-center text-[#F2EFE7] hover:bg-[#2A3D30] transition"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {monthsToRender.map(renderMonth)}
      </div>
    </div>
  );
}
