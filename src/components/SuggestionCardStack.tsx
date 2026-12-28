import { useRef, useState, type PointerEvent } from 'react';
import { MapPin, Plus, SkipForward, Sparkles, X } from 'lucide-react';
import type { PlaceItem } from '../types';

interface SuggestionCardStackProps {
  suggestions: PlaceItem[];
  loading: boolean;
  onAddPlace: (place: PlaceItem) => void;
  onFinish: () => void;
}

// Blue, purple, white, and green shades in between
const CARD_PALETTES = [
  'linear-gradient(145deg, #ffffff 0%, #e0f2fe 45%, #c7d2fe 100%)',
  'linear-gradient(145deg, #f5f3ff 0%, #ede9fe 48%, #a7f3d0 100%)',
  'linear-gradient(145deg, #ecfdf5 0%, #d1fae5 42%, #bae6fd 100%)',
  'linear-gradient(145deg, #ffffff 0%, #ddd6fe 50%, #99f6e4 100%)',
  'linear-gradient(145deg, #dbeafe 0%, #e0e7ff 50%, #dcfce7 100%)',
  'linear-gradient(145deg, #f0fdfa 0%, #e0f2fe 48%, #e9d5ff 100%)',
];

export function SuggestionCardStack({
  suggestions,
  loading,
  onAddPlace,
  onFinish,
}: SuggestionCardStackProps) {
  const [index, setIndex] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [addedCount, setAddedCount] = useState(0);
  const startXRef = useRef(0);

  const remaining = suggestions.slice(index);
  const current = remaining[0];

  const dismiss = () => {
    setDragX(0);
    if (index + 1 >= suggestions.length) {
      onFinish();
    } else {
      setIndex((i) => i + 1);
    }
  };

  const accept = () => {
    if (!current) return;
    onAddPlace({ ...current, suggested: true });
    setAddedCount((c) => c + 1);
    setDragX(0);
    if (index + 1 >= suggestions.length) {
      onFinish();
    } else {
      setIndex((i) => i + 1);
    }
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    startXRef.current = e.clientX;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setDragX(e.clientX - startXRef.current);
  };

  const onPointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (dragX < -95) {
      dismiss();
    } else if (dragX > 95) {
      accept();
    } else {
      setDragX(0);
    }
  };

  return (
    <div className="relative w-full max-w-lg mx-auto py-4">
      {/* Top-right SKIP button */}
      <div className="flex items-center justify-between mb-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 text-indigo-800 text-xs font-extrabold border border-indigo-100 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
          {addedCount} added from suggestions
        </span>
        <button
          type="button"
          onClick={onFinish}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-indigo-50 text-indigo-900 font-extrabold text-xs shadow-md border border-indigo-200 transition cursor-pointer"
        >
          Skip
          <SkipForward className="w-3.5 h-3.5" />
        </button>
      </div>

      {loading ? (
        <div className="h-[370px] rounded-[2.25rem] bg-gradient-to-br from-blue-50 via-purple-50 to-emerald-50 border-2 border-white shadow-xl flex flex-col items-center justify-center p-8 text-center">
          <div className="w-12 h-12 rounded-full border-4 border-purple-200 border-t-emerald-500 animate-spin mb-4" />
          <h3 className="font-extrabold text-indigo-950 text-lg">Discovering nearby gems…</h3>
          <p className="text-xs text-slate-600 mt-1">
            Studying your route and searching popular spots nearby from the web.
          </p>
        </div>
      ) : !current ? (
        <div className="h-[320px] rounded-[2.25rem] bg-gradient-to-br from-white via-blue-50 to-emerald-50 border-2 border-white shadow-xl flex flex-col items-center justify-center p-8 text-center">
          <span className="text-4xl mb-3" aria-hidden="true">🗺️</span>
          <h3 className="font-extrabold text-indigo-950 text-xl">All suggestions reviewed!</h3>
          <p className="text-sm text-slate-600 mt-1 mb-5">
            Ready to view your finalized map route with flying plane preview.
          </p>
          <button
            type="button"
            onClick={onFinish}
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-600 text-white font-extrabold text-sm shadow-lg cursor-pointer"
          >
            Finalize Travel Plan →
          </button>
        </div>
      ) : (
        <div className="relative h-[400px] flex items-center justify-center select-none">
          {/* Background stacked cards */}
          {remaining
            .slice(1, 3)
            .reverse()
            .map((card, i) => {
              const depth = remaining.slice(1, 3).length - i;
              return (
                <div
                  key={card.id}
                  aria-hidden="true"
                  className="absolute w-full h-[350px] rounded-[2.25rem] border-2 border-white shadow-lg"
                  style={{
                    background: CARD_PALETTES[(index + depth) % CARD_PALETTES.length],
                    transform: `translateY(${depth * 14}px) scale(${1 - depth * 0.045})`,
                    opacity: 0.9 - depth * 0.12,
                  }}
                />
              );
            })}

          {/* Active draggable card */}
          <div
            key={current.id}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            style={{
              background: CARD_PALETTES[index % CARD_PALETTES.length],
              transform: `translate3d(${dragX}px, ${Math.abs(dragX) * 0.08}px, 0) rotate(${dragX * 0.045}deg)`,
              touchAction: 'pan-y',
              transition: isDragging ? 'none' : 'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className="relative z-10 w-full h-[360px] rounded-[2.25rem] border-2 border-white shadow-2xl p-7 flex flex-col justify-between cursor-grab active:cursor-grabbing"
          >
            {/* Swipe hints */}
            {dragX < -40 && (
              <div className="absolute top-6 right-6 px-3 py-1 rounded-full bg-purple-700 text-white text-xs font-extrabold rotate-12">
                Swipe Away
              </div>
            )}
            {dragX > 40 && (
              <div className="absolute top-6 left-6 px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-extrabold -rotate-12">
                ADD!
              </div>
            )}

            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="px-3 py-1 rounded-full bg-white/80 text-indigo-800 text-[11px] font-extrabold uppercase tracking-wider border border-indigo-100">
                  {current.category || 'Popular Spot'}
                </span>
                <span className="text-xs font-extrabold text-blue-900/70">
                  {index + 1} / {suggestions.length}
                </span>
              </div>

              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 via-purple-500 to-emerald-500 text-white flex items-center justify-center shadow-lg mb-4">
                <MapPin className="w-7 h-7" />
              </div>

              <h3 className="text-2xl font-extrabold text-slate-900 leading-tight">
                {current.name}
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed mt-2 line-clamp-4">
                {current.description || 'A popular nearby highlight loved by travelers visiting this area.'}
              </p>
            </div>

            <div className="flex items-center gap-3 pt-4">
              <button
                type="button"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={dismiss}
                className="flex-1 py-3 rounded-2xl bg-white/85 hover:bg-white text-purple-800 font-extrabold text-sm border border-purple-200 shadow-sm inline-flex items-center justify-center gap-1.5 cursor-pointer transition"
              >
                <X className="w-4 h-4" />
                Not Now
              </button>
              <button
                type="button"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={accept}
                className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-600 hover:brightness-105 text-white font-extrabold text-sm shadow-lg inline-flex items-center justify-center gap-1.5 cursor-pointer transition"
              >
                <Plus className="w-4 h-4 stroke-[3]" />
                ADD
              </button>
            </div>
          </div>
        </div>
      )}

      <p className="text-center text-xs font-semibold text-slate-600 mt-2">
        Drag a card left to swipe away, or right / click <strong>ADD</strong> to include it in your trip.
      </p>
    </div>
  );
}
