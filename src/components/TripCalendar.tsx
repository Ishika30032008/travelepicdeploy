import { useMemo, useState } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import type { Trip } from '../types';
import { formatTime } from '../utils/routeOptimizer';

interface TripCalendarProps {
  trips: Trip[];
  onSelectTrip?: (tripId: string) => void;
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function TripCalendar({ trips, onSelectTrip }: TripCalendarProps) {
  const initialDate = useMemo(() => {
    const upcoming = trips.find((t) => !t.completed && t.startDate);
    if (upcoming) {
      const d = new Date(`${upcoming.startDate}T00:00:00`);
      if (!Number.isNaN(d.getTime())) return d;
    }
    return new Date();
  }, [trips]);

  const [viewYear, setViewYear] = useState(initialDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(initialDate.getMonth());
  const [selectedIso, setSelectedIso] = useState<string | null>(
    trips.find((t) => !t.completed && t.startDate)?.startDate || null
  );

  const monthLabel = new Date(viewYear, viewMonth, 1).toLocaleDateString(undefined, {
    month: 'long',
    year: 'numeric',
  });

  const days = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1).getDay();
    const totalDays = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: Array<{ iso: string | null; day: number | null }> = [];
    for (let i = 0; i < firstDay; i++) cells.push({ iso: null, day: null });
    for (let d = 1; d <= totalDays; d++) {
      const m = String(viewMonth + 1).padStart(2, '0');
      const dayStr = String(d).padStart(2, '0');
      cells.push({ iso: `${viewYear}-${m}-${dayStr}`, day: d });
    }
    return cells;
  }, [viewYear, viewMonth]);

  const tripsByDay = useMemo(() => {
    const map = new Map<string, Trip[]>();
    for (const trip of trips) {
      if (!trip.startDate || !trip.endDate) continue;
      const start = new Date(`${trip.startDate}T00:00:00`);
      const end = new Date(`${trip.endDate}T00:00:00`);
      if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) continue;
      const cur = new Date(start.getTime());
      let guard = 0;
      while (cur <= end && guard < 180) {
        const iso = `${cur.getFullYear()}-${String(cur.getMonth() + 1).padStart(2, '0')}-${String(
          cur.getDate()
        ).padStart(2, '0')}`;
        const list = map.get(iso) || [];
        list.push(trip);
        map.set(iso, list);
        cur.setDate(cur.getDate() + 1);
        guard++;
      }
    }
    return map;
  }, [trips]);

  const selectedDayTrips = selectedIso ? tripsByDay.get(selectedIso) || [] : [];

  const goPrev = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };
  const goNext = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  return (
    <div className="bg-white/85 backdrop-blur-md rounded-3xl p-5 sm:p-6 border border-white shadow-lg">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-500 text-white flex items-center justify-center shadow-sm">
            <CalendarIcon className="w-4.5 h-4.5" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-sky-950 leading-tight">Interactive Trip Calendar</h2>
            <p className="text-xs text-slate-500">Tap any highlighted date to inspect your saved schedule</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous month"
            className="w-8 h-8 rounded-full bg-sky-50 hover:bg-sky-100 text-sky-800 flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="min-w-[120px] text-center text-sm font-extrabold text-sky-950">{monthLabel}</span>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next month"
            className="w-8 h-8 rounded-full bg-sky-50 hover:bg-sky-100 text-sky-800 flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1.5 text-center mb-1.5">
        {WEEKDAYS.map((w) => (
          <div key={w} className="text-[11px] font-bold uppercase tracking-wider text-slate-400 py-1">
            {w}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1.5">
        {days.map((cell, idx) => {
          if (!cell.iso || !cell.day) {
            return <div key={`empty-${idx}`} className="h-11 rounded-xl" />;
          }
          const dayTrips = tripsByDay.get(cell.iso) || [];
          const isSelected = selectedIso === cell.iso;
          return (
            <button
              key={cell.iso}
              type="button"
              onClick={() => setSelectedIso(cell.iso)}
              className={`h-11 rounded-xl flex flex-col items-center justify-center text-xs font-bold transition relative cursor-pointer border ${
                isSelected
                  ? 'bg-sky-600 text-white border-sky-600 shadow-md scale-[1.03]'
                  : dayTrips.length > 0
                  ? 'bg-sky-50 text-sky-950 border-sky-200 hover:bg-sky-100'
                  : 'bg-slate-50/70 text-slate-600 border-transparent hover:bg-slate-100'
              }`}
            >
              <span>{cell.day}</span>
              {dayTrips.length > 0 && (
                <div className="flex gap-0.5 mt-0.5">
                  {dayTrips.slice(0, 3).map((t) => (
                    <span
                      key={t.id}
                      className="w-2 h-2 rounded-full border border-white"
                      style={{ backgroundColor: t.bagColor }}
                      title={t.title}
                    />
                  ))}
                </div>
              )}
            </button>
          );
        })}
      </div>

      {selectedIso && (
        <div className="mt-4 pt-4 border-t border-slate-100">
          <div className="text-xs font-extrabold uppercase tracking-wider text-sky-800 mb-2">
            Schedule for {new Date(`${selectedIso}T00:00:00`).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
          </div>
          {selectedDayTrips.length === 0 ? (
            <p className="text-xs text-slate-500">No trips scheduled on this day yet.</p>
          ) : (
            <div className="space-y-2.5">
              {selectedDayTrips.map((trip) => {
                const dayStops = trip.places.filter(
                  (p) => p.scheduledStart && p.scheduledStart.slice(0, 10) === selectedIso
                );
                return (
                  <div
                    key={trip.id}
                    className="rounded-2xl p-3 bg-gradient-to-r from-sky-50/90 to-white border border-sky-100 flex flex-col gap-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectTrip?.(trip.id)}
                        className="inline-flex items-center gap-2 font-extrabold text-sm text-sky-950 hover:text-sky-600 cursor-pointer"
                      >
                        <span className="w-3 h-3 rounded-full" style={{ backgroundColor: trip.bagColor }} />
                        {trip.title || trip.att}
                      </button>
                      <span className="text-[11px] font-bold text-slate-500">{trip.country}</span>
                    </div>
                    {dayStops.length > 0 ? (
                      <ul className="space-y-1 pl-5">
                        {dayStops.map((s) => (
                          <li key={s.id} className="text-xs text-slate-700 flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                            <span className="font-bold">{formatTime(s.scheduledStart)}</span>
                            <span>{s.name}</span>
                            {s.booked && (
                              <span className="ml-auto px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold">
                                Booked
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-xs text-slate-500 pl-5">Trip day — explore {trip.att} at your own pace.</p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
