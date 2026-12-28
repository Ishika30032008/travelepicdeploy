import { useEffect, useRef, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Edit3,
  MapPin,
  Plus,
  Strikethrough,
  Trash2,
  Wallet,
  X,
} from 'lucide-react';
import type { PlannerStep, Trip } from '../types';
import { formatCurrency, formatShortDate } from '../utils/routeOptimizer';
import { SuitcaseSvg } from './Artwork';
import { BrandLogo } from './BrandLogo';

interface SavedTripsScreenProps {
  trips: Trip[];
  initialSelectedTripId?: string | null;
  onClearInitialSelected?: () => void;
  onPlanOneMore: () => void;
  onEditTrip: (trip: Trip, step: PlannerStep) => void;
  onDeleteTrip: (tripId: string) => void;
  onToggleComplete: (tripId: string) => void;
  onToggleStrike: (tripId: string) => void;
}

function CountdownClock({ targetDate }: { targetDate: string }) {
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const target = new Date(`${targetDate}T09:00:00`).getTime();
  const diff = target - now;

  if (Number.isNaN(target)) return <span className="text-sm font-bold text-slate-500">Date TBD</span>;
  if (diff <= 0) {
    return (
      <div className="text-sm font-extrabold text-emerald-700">
        🎉 Adventure has started / completed!
      </div>
    );
  }

  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);

  return (
    <div className="grid grid-cols-4 gap-2 text-center mt-1" aria-label={`Countdown: ${days} days, ${hours} hours, ${mins} minutes, ${secs} seconds`}>
      {[
        { v: days, l: 'Days' },
        { v: hours, l: 'Hrs' },
        { v: mins, l: 'Min' },
        { v: secs, l: 'Sec' },
      ].map((u) => (
        <div key={u.l} className="rounded-xl bg-white/90 py-1.5 px-1 shadow-xs border border-indigo-100">
          <div className="text-lg font-extrabold tabular-nums text-indigo-700 leading-none">
            {String(u.v).padStart(2, '0')}
          </div>
          <div className="text-[10px] font-bold text-slate-500 mt-0.5 uppercase">{u.l}</div>
        </div>
      ))}
    </div>
  );
}

export function SavedTripsScreen({
  trips,
  initialSelectedTripId,
  onClearInitialSelected,
  onPlanOneMore,
  onEditTrip,
  onDeleteTrip,
  onToggleComplete,
  onToggleStrike,
}: SavedTripsScreenProps) {
  const [selectedTripId, setSelectedTripId] = useState<string | null>(initialSelectedTripId || null);
  const [deleteTarget, setDeleteTarget] = useState<Trip | null>(null);
  const [holdingId, setHoldingId] = useState<string | null>(null);
  const pressTimerRef = useRef<number | null>(null);
  const pressTriggeredRef = useRef(false);

  const summaryDialogRef = useRef<HTMLDialogElement>(null);
  const deleteDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (initialSelectedTripId) {
      setSelectedTripId(initialSelectedTripId);
      onClearInitialSelected?.();
    }
  }, [initialSelectedTripId, onClearInitialSelected]);

  const selectedTrip = trips.find((t) => t.id === selectedTripId) || null;

  useEffect(() => {
    const dlg = summaryDialogRef.current;
    if (!dlg) return;
    if (selectedTrip && !dlg.open) dlg.showModal();
    if (!selectedTrip && dlg.open) dlg.close();
  }, [selectedTrip]);

  useEffect(() => {
    const dlg = deleteDialogRef.current;
    if (!dlg) return;
    if (deleteTarget && !dlg.open) dlg.showModal();
    if (!deleteTarget && dlg.open) dlg.close();
  }, [deleteTarget]);

  const startHold = (trip: Trip) => {
    pressTriggeredRef.current = false;
    setHoldingId(trip.id);
    if (pressTimerRef.current) window.clearTimeout(pressTimerRef.current);
    pressTimerRef.current = window.setTimeout(() => {
      pressTriggeredRef.current = true;
      setHoldingId(null);
      setDeleteTarget(trip);
    }, 620);
  };

  const endHold = () => {
    if (pressTimerRef.current) {
      window.clearTimeout(pressTimerRef.current);
      pressTimerRef.current = null;
    }
    setHoldingId(null);
  };

  const handleBagClick = (trip: Trip) => {
    if (pressTriggeredRef.current) {
      pressTriggeredRef.current = false;
      return;
    }
    setSelectedTripId(trip.id);
  };

  const totalCost = (trip: Trip) =>
    trip.expenses.reduce((sum, r) => sum + r.quantity * r.unitCost, 0);

  return (
    <main className="flex-1 min-h-screen p-5 sm:p-8 overflow-y-auto bg-gradient-to-br from-[#e7f8ff] via-[#f5f3ff] to-[#fef2f8]">
      <header className="flex flex-wrap items-center justify-between gap-4 mb-7 pr-14 lg:pr-0">
        <div>
          <BrandLogo size="sm" />
          <h1 className="text-2xl sm:text-3xl font-extrabold text-sky-950 mt-2">
            My Saved Trips <span aria-hidden="true">🧳</span>
          </h1>
          <p className="text-sm text-slate-600 mt-0.5">
            Tap any colorful suitcase to view its summary & live countdown. <strong>Hold</strong> a bag name to delete it.
          </p>
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {trips.map((trip, idx) => {
          const isHolding = holdingId === trip.id;
          return (
            <div
              key={trip.id}
              onPointerDown={() => startHold(trip)}
              onPointerUp={endHold}
              onPointerLeave={endHold}
              onPointerCancel={endHold}
              onContextMenu={(e) => {
                e.preventDefault();
                setDeleteTarget(trip);
              }}
              className={`group relative rounded-[2rem] bg-white/85 backdrop-blur-md p-5 border border-white shadow-lg hover:shadow-xl transition-all flex flex-col items-center text-center select-none ${
                isHolding ? 'scale-95 ring-4 ring-rose-300' : 'hover:-translate-y-1'
              } ${trip.struckOut ? 'trip-struck' : ''}`}
            >
              {/* Status badge */}
              <div className="absolute top-4 left-4">
                {trip.completed ? (
                  <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-extrabold uppercase tracking-wide">
                    Completed
                  </span>
                ) : (
                  <span className="px-2.5 py-1 rounded-full bg-sky-100 text-sky-700 text-[10px] font-extrabold uppercase tracking-wide">
                    Upcoming
                  </span>
                )}
              </div>

              {/* Accessible Delete trigger button (complementing hold gesture) */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setDeleteTarget(trip);
                }}
                aria-label={`Delete ${trip.title || trip.att}`}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-rose-100 text-slate-400 hover:text-rose-600 flex items-center justify-center transition cursor-pointer"
                title="Or press and hold on the bag name"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => handleBagClick(trip)}
                className="w-full flex flex-col items-center pt-5 cursor-pointer"
              >
                <SuitcaseSvg
                  color={trip.bagColor}
                  accent={trip.bagAccent}
                  label={trip.att}
                  className="w-40 h-36 drop-shadow-md transition-transform group-hover:scale-105 anim-bag-bounce"
                />
                <div className="mt-2 font-extrabold text-lg text-sky-950 line-clamp-1">
                  {trip.title || trip.att}
                </div>
                <div className="text-xs font-bold text-slate-500 mt-0.5">
                  {trip.country} · {trip.days} {trip.days === 1 ? 'day' : 'days'}
                </div>
                <div className="mt-2 inline-flex items-center gap-2 text-xs font-extrabold text-sky-700 bg-sky-50 px-3 py-1 rounded-full border border-sky-100">
                  <span>{formatShortDate(trip.startDate)}</span>
                  <span>·</span>
                  <span>{formatCurrency(totalCost(trip), trip.currency)}</span>
                </div>
                <span className="sr-only">Bag #{idx + 1}</span>
              </button>

              {trip.completed && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleStrike(trip.id);
                  }}
                  className="mt-3 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11px] font-bold cursor-pointer"
                >
                  <Strikethrough className="w-3 h-3" />
                  {trip.struckOut ? 'Restore trip' : 'Strike off list'}
                </button>
              )}

              <p className="mt-2 text-[10px] font-semibold text-slate-400">
                Hold name to delete
              </p>
            </div>
          );
        })}

        {/* End-of-list: Plan one more trip */}
        <button
          type="button"
          onClick={onPlanOneMore}
          className="min-h-[280px] rounded-[2rem] border-3 border-dashed border-sky-300 bg-white/55 hover:bg-white/85 backdrop-blur-sm p-6 flex flex-col items-center justify-center text-center transition-all hover:scale-[1.02] cursor-pointer shadow-sm group"
        >
          <span className="w-16 h-16 rounded-full bg-gradient-to-br from-rose-500 to-pink-500 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform mb-4">
            <Plus className="w-9 h-9 stroke-[2.8]" />
          </span>
          <span className="font-extrabold text-lg text-sky-950">Plan one more trip</span>
          <span className="text-xs text-slate-600 mt-1 max-w-[180px]">
            Launch the watercolor planner & pack another colorful bag!
          </span>
        </button>
      </div>

      {/* Trip Summary Modal (Native <dialog>) */}
      <dialog
        ref={summaryDialogRef}
        aria-labelledby="summary-trip-title"
        onClose={() => setSelectedTripId(null)}
        className="w-full max-w-2xl"
      >
        {selectedTrip && (
          <div className="bg-gradient-to-br from-white via-sky-50 to-indigo-50 rounded-[2rem] p-6 sm:p-8 shadow-2xl border-2 border-white relative">
            <button
              type="button"
              onClick={() => setSelectedTripId(null)}
              aria-label="Close trip summary"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4 mb-6 pr-10">
              <SuitcaseSvg color={selectedTrip.bagColor} accent={selectedTrip.bagAccent} className="w-20 h-18 shrink-0" />
              <div>
                <div className="text-xs font-extrabold uppercase tracking-wider text-sky-600">
                  {selectedTrip.country}
                </div>
                <h1 id="summary-trip-title" className="text-2xl sm:text-3xl font-extrabold text-sky-950">
                  {selectedTrip.title || selectedTrip.att}
                </h1>
                <p className="text-xs font-semibold text-slate-500 mt-0.5">
                  {formatShortDate(selectedTrip.startDate)} → {formatShortDate(selectedTrip.endDate)}
                </p>
              </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-5">
              <div className="rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 p-4 border border-amber-200/80">
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase text-amber-700">
                  <Wallet className="w-4 h-4" /> Total Cost
                </div>
                <div className="text-2xl font-extrabold text-amber-950 mt-1">
                  {formatCurrency(totalCost(selectedTrip), selectedTrip.currency)}
                </div>
                <div className="text-[11px] text-amber-800/80">{selectedTrip.expenses.length} budget line items</div>
              </div>

              <div className="rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 p-4 border border-emerald-200/80">
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase text-emerald-700">
                  <Calendar className="w-4 h-4" /> Days of the Trip
                </div>
                <div className="text-2xl font-extrabold text-emerald-950 mt-1">
                  {selectedTrip.days} {selectedTrip.days === 1 ? 'Day' : 'Days'}
                </div>
                <div className="text-[11px] text-emerald-800/80">
                  From {selectedTrip.origin?.name || 'your home city'}
                </div>
              </div>

              <div className="sm:col-span-2 rounded-2xl bg-gradient-to-br from-indigo-50 to-sky-50 p-4 border border-indigo-200/80">
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase text-indigo-700 mb-1">
                  <Clock className="w-4 h-4" /> Real-Time Countdown Clock
                </div>
                <CountdownClock targetDate={selectedTrip.startDate} />
              </div>

              <div className="sm:col-span-2 rounded-2xl bg-white/90 p-4 border border-sky-100">
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase text-sky-700 mb-2">
                  <MapPin className="w-4 h-4 text-rose-500" /> Major Places to Visit ({selectedTrip.places.length})
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedTrip.places.map((p, i) => (
                    <span
                      key={p.id}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-xs font-bold text-sky-900"
                    >
                      <span className="w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] inline-flex items-center justify-center">
                        {i + 1}
                      </span>
                      {p.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Edit jump buttons */}
            <div className="pt-4 border-t border-slate-200/70">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2.5">
                Edit Details in Plan Your Trip
              </div>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { step: 'places', label: 'Edit Places' },
                    { step: 'dates', label: 'Edit Dates' },
                    { step: 'route-map', label: 'Edit Route Order' },
                    { step: 'timeline', label: 'Edit Travel Modes' },
                    { step: 'expenses', label: 'Edit Expenses' },
                  ] as Array<{ step: PlannerStep; label: string }>
                ).map((item) => (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => {
                      const t = selectedTrip;
                      setSelectedTripId(null);
                      onEditTrip(t, item.step);
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-sm transition cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    {item.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => onToggleComplete(selectedTrip.id)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition cursor-pointer ml-auto"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {selectedTrip.completed ? 'Move to Upcoming' : 'Mark Completed'}
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>

      {/* Delete Confirmation Dialog (Native <dialog>) */}
      <dialog
        ref={deleteDialogRef}
        aria-labelledby="del-trip-title"
        onClose={() => setDeleteTarget(null)}
        className="w-full max-w-sm"
      >
        {deleteTarget && (
          <div className="bg-white rounded-3xl p-6 shadow-2xl border border-rose-100 text-center">
            <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto mb-3">
              <Trash2 className="w-6 h-6" />
            </div>
            <h1 id="del-trip-title" className="text-xl font-extrabold text-slate-900">
              Delete this trip?
            </h1>
            <p className="text-sm text-slate-600 mt-2">
              Are you sure you want to remove <strong>{deleteTarget.title || deleteTarget.att}</strong> from your saved trips? This cannot be undone.
            </p>
            <div className="flex items-center gap-2.5 mt-6">
              <button
                type="button"
                autoFocus
                onClick={() => setDeleteTarget(null)}
                className="flex-1 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onDeleteTrip(deleteTarget.id);
                  setDeleteTarget(null);
                }}
                className="flex-1 py-2.5 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm shadow-md cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        )}
      </dialog>
    </main>
  );
}
