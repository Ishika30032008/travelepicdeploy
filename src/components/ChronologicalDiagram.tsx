import { useEffect, useRef, useState } from 'react';
import {
  Bus,
  Car,
  Check,
  Clock,
  Footprints,
  Home,
  MapPin,
  Plane,
  Ship,
  TrainFront,
  X,
} from 'lucide-react';
import type { OriginLocation, PlaceItem, TransportMode, TravelLeg } from '../types';
import { formatShortDate, formatTime } from '../utils/routeOptimizer';

interface ChronologicalDiagramProps {
  origin: OriginLocation | null;
  places: PlaceItem[];
  legs: TravelLeg[];
  onUpdateLeg: (legId: string, mode: TransportMode, notes: string, cost?: number) => void;
  onContinue: () => void;
}

const MODES: Array<{ id: TransportMode; icon: typeof Plane; color: string }> = [
  { id: 'Flight', icon: Plane, color: '#0284c7' },
  { id: 'Train', icon: TrainFront, color: '#0d9488' },
  { id: 'Car / Cab', icon: Car, color: '#7c3aed' },
  { id: 'Bus', icon: Bus, color: '#ea580c' },
  { id: 'Metro / Subway', icon: TrainFront, color: '#2563eb' },
  { id: 'Ferry / Boat', icon: Ship, color: '#0891b2' },
  { id: 'Walk', icon: Footprints, color: '#16a34a' },
  { id: 'Other', icon: MapPin, color: '#db2777' },
];

export function ChronologicalDiagram({
  origin,
  places,
  legs,
  onUpdateLeg,
  onContinue,
}: ChronologicalDiagramProps) {
  const [activeLeg, setActiveLeg] = useState<TravelLeg | null>(null);
  const [mode, setMode] = useState<TransportMode>('Flight');
  const [notes, setNotes] = useState('');
  const [cost, setCost] = useState('');
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (activeLeg && !dlg.open) dlg.showModal();
    if (!activeLeg && dlg.open) dlg.close();
  }, [activeLeg]);

  const openLegEditor = (leg: TravelLeg) => {
    setActiveLeg(leg);
    setMode(leg.mode || (leg.distanceKm > 350 ? 'Flight' : leg.distanceKm > 60 ? 'Train' : 'Car / Cab'));
    setNotes(leg.notes || '');
    setCost(leg.cost !== undefined ? String(leg.cost) : '');
  };

  const saveLeg = () => {
    if (!activeLeg) return;
    const parsedCost = cost.trim() === '' ? undefined : Math.max(0, Number(cost) || 0);
    onUpdateLeg(activeLeg.id, mode, notes.trim(), parsedCost);
    setActiveLeg(null);
  };

  const completedCount = legs.filter((l) => Boolean(l.mode)).length;

  return (
    <div className="w-full max-w-3xl mx-auto pb-10">
      <div className="text-center mb-6">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/85 text-sky-800 text-xs font-extrabold uppercase tracking-wider border border-white shadow-sm">
          Interactive Journey Diagram
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-sky-950 mt-2">
          Chronological Trip Timeline
        </h2>
        <p className="text-sm text-slate-600 mt-1">
          Click any <strong>dotted line</strong> between places to add how you’ll travel. Once saved, it turns into a <strong>solid line</strong>!
        </p>
        <div className="mt-3 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 text-xs font-bold text-slate-700 border border-white shadow-xs">
          <span>{completedCount} / {legs.length} connections configured</span>
          {completedCount === legs.length && legs.length > 0 && (
            <span className="text-emerald-600 inline-flex items-center gap-0.5 font-extrabold">
              <Check className="w-3.5 h-3.5" /> All set!
            </span>
          )}
        </div>
      </div>

      {/* Chronological node + connector flow */}
      <div className="relative flex flex-col items-center">
        {/* Starting residing location node */}
        {origin && (
          <div className="w-full max-w-xl rounded-3xl bg-gradient-to-r from-amber-50 via-white to-sky-50 border-2 border-amber-300 shadow-lg p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-white flex items-center justify-center shrink-0 shadow-md">
              <Home className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-700">
                Starting From (Home / Residing Place)
              </div>
              <div className="text-lg font-extrabold text-slate-900 truncate">{origin.name}</div>
              {origin.country && <div className="text-xs text-slate-500">{origin.country}</div>}
            </div>
          </div>
        )}

        {/* Stops with clickable dotted/solid connectors */}
        {places.map((place, idx) => {
          const leg = legs.find((l) => l.toId === place.id);
          const hasMode = Boolean(leg?.mode);
          const ModeIcon = MODES.find((m) => m.id === leg?.mode)?.icon || Plane;
          const modeColor = MODES.find((m) => m.id === leg?.mode)?.color || '#0284c7';

          return (
            <div key={place.id} className="w-full max-w-xl flex flex-col items-center">
              {leg && (
                <button
                  type="button"
                  onClick={() => openLegEditor(leg)}
                  className="group relative my-1 flex flex-col items-center cursor-pointer py-1 focus-visible:outline-offset-4"
                  aria-label={`Set travel method from ${leg.fromName} to ${leg.toName}`}
                >
                  {/* Top vertical segment */}
                  <span
                    className={`w-0.5 h-8 transition-all ${
                      hasMode
                        ? 'border-l-4 border-solid'
                        : 'border-l-4 border-dashed border-rose-400 group-hover:border-rose-600'
                    }`}
                    style={hasMode ? { borderColor: modeColor } : undefined}
                  />

                  {/* Interactive transport pill */}
                  <span
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-extrabold shadow-md border-2 transition-all group-hover:scale-105 ${
                      hasMode
                        ? 'text-white border-white'
                        : 'bg-white text-rose-700 border-dashed border-rose-400 hover:bg-rose-50'
                    }`}
                    style={hasMode ? { backgroundColor: modeColor } : undefined}
                  >
                    <ModeIcon className="w-3.5 h-3.5" />
                    {hasMode ? (
                      <>
                        <span>{leg.mode}</span>
                        <span className="opacity-80">· {leg.distanceKm} km (~{leg.estimatedHours}h)</span>
                        {leg.notes && <span className="opacity-90 font-semibold">· {leg.notes}</span>}
                      </>
                    ) : (
                      <span>
                        + Add travel mode ({leg.distanceKm} km · ~{leg.estimatedHours}h)
                      </span>
                    )}
                  </span>

                  {/* Bottom vertical segment */}
                  <span
                    className={`w-0.5 h-8 transition-all ${
                      hasMode
                        ? 'border-l-4 border-solid'
                        : 'border-l-4 border-dashed border-rose-400 group-hover:border-rose-600'
                    }`}
                    style={hasMode ? { borderColor: modeColor } : undefined}
                  />
                </button>
              )}

              {/* Destination Place Card */}
              <div className="w-full rounded-3xl bg-white/90 backdrop-blur-md border-2 border-white shadow-lg p-5 flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-rose-500 to-pink-500 text-white font-extrabold text-lg flex items-center justify-center shrink-0 shadow-md">
                  {idx + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-extrabold text-sky-950 truncate">{place.name}</h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-700 text-[11px] font-bold border border-sky-100">
                      Stay ~{place.stayHours}h
                    </span>
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs font-bold text-slate-600">
                    <span className="inline-flex items-center gap-1 text-indigo-700">
                      <Clock className="w-3.5 h-3.5" />
                      {formatShortDate(place.scheduledStart)}
                    </span>
                    <span className="px-2 py-0.5 rounded-lg bg-indigo-50 text-indigo-800">
                      {formatTime(place.scheduledStart)} – {formatTime(place.scheduledEnd)}
                    </span>
                  </div>
                  {place.description && (
                    <p className="text-xs text-slate-500 mt-1.5 line-clamp-2">{place.description}</p>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex justify-center">
        <button
          type="button"
          onClick={onContinue}
          className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-sky-600 via-teal-500 to-indigo-600 hover:brightness-105 text-white font-extrabold text-base shadow-xl transition cursor-pointer"
        >
          Proceed to Expense Manager →
        </button>
      </div>

      {/* Transport Mode Native Dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby="transport-modal-title"
        onClose={() => setActiveLeg(null)}
        className="w-full max-w-md"
      >
        {activeLeg && (
          <div className="bg-white rounded-[2rem] p-6 shadow-2xl border border-sky-100 relative">
            <button
              type="button"
              onClick={() => setActiveLeg(null)}
              aria-label="Close transport modal"
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <h1 id="transport-modal-title" className="text-xl font-extrabold text-sky-950 pr-8">
              How will you travel?
            </h1>
            <p className="text-xs font-semibold text-slate-500 mt-1 mb-4">
              {activeLeg.fromName} → {activeLeg.toName} ({activeLeg.distanceKm} km)
            </p>

            <div className="grid grid-cols-2 gap-2 mb-4">
              {MODES.map((m) => {
                const Icon = m.icon;
                const selected = mode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMode(m.id)}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border text-xs font-bold transition cursor-pointer ${
                      selected
                        ? 'text-white border-transparent shadow-md'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                    style={selected ? { backgroundColor: m.color } : undefined}
                  >
                    <Icon className="w-4 h-4" />
                    {m.id}
                  </button>
                );
              })}
            </div>

            <div className="space-y-3">
              <div>
                <label htmlFor="leg-notes" className="block text-xs font-bold text-slate-600 mb-1">
                  Details / Notes (optional)
                </label>
                <input
                  id="leg-notes"
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g., Morning express, Heathrow Express, Uber"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label htmlFor="leg-cost" className="block text-xs font-bold text-slate-600 mb-1">
                  Estimated Travel Cost (optional)
                </label>
                <input
                  id="leg-cost"
                  type="number"
                  min={0}
                  step="any"
                  value={cost}
                  onChange={(e) => setCost(e.target.value)}
                  placeholder="e.g., 45"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
            </div>

            <div className="flex gap-2.5 mt-5">
              <button
                type="button"
                onClick={() => setActiveLeg(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={saveLeg}
                className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-sky-600 to-teal-600 text-white font-extrabold text-sm shadow-md cursor-pointer"
              >
                Save Connection
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
