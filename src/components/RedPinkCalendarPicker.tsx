import { useMemo, useState } from 'react';
import { CalendarDays, ChevronDown, ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import { addDaysIso, diffDaysInclusive, formatShortDate } from '../utils/routeOptimizer';

interface RedPinkCalendarPickerProps {
  startDate: string;
  endDate: string;
  days: number;
  onChange: (start: string, end: string, days: number) => void;
}

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export function RedPinkCalendarPicker({
  startDate,
  endDate,
  days,
  onChange,
}: RedPinkCalendarPickerProps) {
  const [open, setOpen] = useState(true);
  const baseDate = useMemo(() => {
    const d = new Date(`${startDate}T00:00:00`);
    return Number.isNaN(d.getTime()) ? new Date() : d;
  }, []);
  const [year, setYear] = useState(baseDate.getFullYear());
  const [month, setMonth] = useState(baseDate.getMonth());
  const [pickingEnd, setPickingEnd] = useState(false);

  const monthLabel = new Date(year, month, 1).toLocaleDateString(undefined, {
    month: 'long',
    year: 'numeric',
  });

  const cells = useMemo(() => {
    const first = new Date(year, month, 1).getDay();
    const count = new Date(year, month + 1, 0).getDate();
    const arr: Array<{ iso: string | null; day: number | null }> = [];
    for (let i = 0; i < first; i++) arr.push({ iso: null, day: null });
    for (let d = 1; d <= count; d++) {
      arr.push({
        iso: `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`,
        day: d,
      });
    }
    return arr;
  }, [year, month]);

  const handleDayClick = (iso: string) => {
    if (!pickingEnd || iso < startDate) {
      const nextEnd = addDaysIso(iso, Math.max(0, days - 1));
      onChange(iso, nextEnd, days);
      setPickingEnd(true);
    } else {
      const newDays = diffDaysInclusive(startDate, iso);
      onChange(startDate, iso, newDays);
      setPickingEnd(false);
    }
  };

  const handleDaysInput = (val: number) => {
    const clamped = Math.max(1, Math.min(60, val || 1));
    onChange(startDate, addDaysIso(startDate, clamped - 1), clamped);
  };

  return (
    <div className="space-y-4">
      {/* Duration control */}
      <div className="rounded-2xl bg-gradient-to-r from-rose-50 to-pink-50 border border-rose-200 p-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <label htmlFor="trip-days-input" className="block text-sm font-extrabold text-rose-900">
            How many days do you want to spend?
          </label>
          <p className="text-xs text-rose-700/80">End date updates automatically when you change duration.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleDaysInput(days - 1)}
            className="w-9 h-9 rounded-full bg-white text-rose-600 font-extrabold border border-rose-200 hover:bg-rose-100 cursor-pointer"
            aria-label="Decrease days"
          >
            −
          </button>
          <input
            id="trip-days-input"
            type="number"
            min={1}
            max={60}
            value={days}
            onChange={(e) => handleDaysInput(Number(e.target.value))}
            className="w-16 text-center py-2 rounded-xl bg-white border border-rose-300 font-extrabold text-rose-900"
          />
          <button
            type="button"
            onClick={() => handleDaysInput(days + 1)}
            className="w-9 h-9 rounded-full bg-white text-rose-600 font-extrabold border border-rose-200 hover:bg-rose-100 cursor-pointer"
            aria-label="Increase days"
          >
            +
          </button>
        </div>
      </div>

      {/* Red-and-pink dropdown calendar trigger */}
      <div className="relative">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="w-full rounded-2xl bg-gradient-to-r from-rose-600 via-red-500 to-pink-500 text-white px-5 py-4 shadow-lg flex items-center justify-between gap-3 hover:brightness-105 transition cursor-pointer"
        >
          <div className="flex items-center gap-3 text-left">
            <span className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
              <CalendarDays className="w-5 h-5" />
            </span>
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-pink-100">
                From When to When
              </div>
              <div className="text-base sm:text-lg font-extrabold">
                {formatShortDate(startDate)} — {formatShortDate(endDate)}
              </div>
            </div>
          </div>
          <ChevronDown className={`w-5 h-5 transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>

        {open && (
          <div className="mt-3 rounded-3xl bg-gradient-to-br from-rose-50 via-pink-50 to-red-50 border-2 border-rose-300 shadow-xl p-5 anim-fade-up">
            <div className="flex items-center justify-between mb-4">
              <button
                type="button"
                onClick={() => {
                  if (month === 0) {
                    setMonth(11);
                    setYear((y) => y - 1);
                  } else setMonth((m) => m - 1);
                }}
                aria-label="Previous month"
                className="w-9 h-9 rounded-full bg-white text-rose-600 border border-rose-200 hover:bg-rose-100 flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="text-base font-extrabold text-rose-900 flex items-center gap-1.5">
                <Heart className="w-4 h-4 fill-pink-400 text-pink-500" />
                {monthLabel}
              </div>
              <button
                type="button"
                onClick={() => {
                  if (month === 11) {
                    setMonth(0);
                    setYear((y) => y + 1);
                  } else setMonth((m) => m + 1);
                }}
                aria-label="Next month"
                className="w-9 h-9 rounded-full bg-white text-rose-600 border border-rose-200 hover:bg-rose-100 flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="text-center text-[11px] font-bold text-rose-700 mb-2">
              {pickingEnd ? 'Now tap your return (end) date' : 'Tap your departure (start) date'}
            </div>

            <div className="grid grid-cols-7 gap-1.5 text-center mb-1.5">
              {WEEKDAYS.map((w, i) => (
                <div key={`${w}-${i}`} className="text-xs font-extrabold text-rose-400 py-1">
                  {w}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1.5">
              {cells.map((cell, i) => {
                if (!cell.iso || !cell.day) return <div key={`e-${i}`} className="h-10" />;
                const isStart = cell.iso === startDate;
                const isEnd = cell.iso === endDate;
                const inRange = cell.iso > startDate && cell.iso < endDate;

                return (
                  <button
                    key={cell.iso}
                    type="button"
                    onClick={() => handleDayClick(cell.iso!)}
                    className={`h-10 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                      isStart || isEnd
                        ? 'bg-gradient-to-br from-red-600 to-rose-500 text-white shadow-md scale-105'
                        : inRange
                        ? 'bg-pink-200/90 text-rose-900 border border-pink-300'
                        : 'bg-white/85 text-rose-900 hover:bg-pink-100 border border-rose-100'
                    }`}
                  >
                    {cell.day}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
