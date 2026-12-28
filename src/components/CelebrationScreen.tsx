import { useEffect } from 'react';
import { Camera, Sparkles } from 'lucide-react';
import { SuitcaseSvg } from './Artwork';

interface CelebrationScreenProps {
  tripName: string;
  bagColor: string;
  bagAccent: string;
  onDone: () => void;
}

export function CelebrationScreen({
  tripName,
  bagColor,
  bagAccent,
  onDone,
}: CelebrationScreenProps) {
  useEffect(() => {
    const t = window.setTimeout(() => onDone(), 4600);
    return () => window.clearTimeout(t);
  }, [onDone]);

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden flex flex-col items-center justify-center text-center px-6"
      style={{
        background: 'linear-gradient(135deg, #98EDFA 0%, #e0f2fe 35%, #fce7f3 70%, #fef9c3 100%)',
      }}
    >
      {/* Flying plane across sky */}
      <div
        className="absolute top-[16%] left-0 pointer-events-none"
        style={{ animation: 'planeAcrossMap 4.2s ease-in-out forwards' }}
        aria-hidden="true"
      >
        <svg width="160" height="72" viewBox="0 0 160 72" fill="none">
          <path d="M10 38h95l30-16 14 4-16 18 14 14-14 4-28-14H10l-8-10 8 0z" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
          <circle cx="48" cy="36" r="3" fill="#38bdf8" />
          <circle cx="64" cy="36" r="3" fill="#38bdf8" />
          <circle cx="80" cy="36" r="3" fill="#38bdf8" />
        </svg>
      </div>

      {/* Birds flying */}
      {[0, 1, 2].map((i) => (
        <svg
          key={i}
          viewBox="0 0 80 30"
          className="absolute left-0 w-16 text-sky-900/55 anim-bird pointer-events-none"
          style={{
            top: `${22 + i * 16}%`,
            animationDelay: `${i * -1.4}s`,
            animationDuration: `${6 + i * 1.5}s`,
          }}
          fill="none"
          aria-hidden="true"
        >
          <path d="M4 18c8-10 18-10 26 0 8-10 18-10 26 0" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      ))}

      {/* Camera clicking pictures with gentle flash burst */}
      <div className="relative z-10 flex items-end justify-center gap-6 mb-8">
        <div className="relative anim-float">
          <div className="w-20 h-20 rounded-3xl bg-white shadow-xl border-2 border-rose-200 flex items-center justify-center text-rose-500">
            <Camera className="w-10 h-10" />
          </div>
          <div
            className="absolute -inset-4 rounded-full bg-yellow-100 pointer-events-none"
            style={{ animation: 'shutterFlash 1.6s ease-in-out infinite' }}
            aria-hidden="true"
          />
          <span className="block text-[11px] font-extrabold text-rose-700 mt-1">Click! 📸</span>
        </div>

        <div className="anim-bag-bounce">
          <SuitcaseSvg color={bagColor} accent={bagAccent} label={tripName} className="w-40 h-36 drop-shadow-2xl" />
          <span className="block text-[11px] font-extrabold text-sky-900 mt-1">Bags Packed!</span>
        </div>
      </div>

      {/* Cute dramatic text */}
      <div className="relative z-10 anim-fade-up">
        <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/85 text-rose-600 text-xs font-extrabold uppercase tracking-widest shadow-sm mb-3">
          <Sparkles className="w-4 h-4 text-amber-500" />
          Bon Voyage!
        </div>
        <h1
          className="text-5xl sm:text-7xl font-extrabold bg-gradient-to-r from-sky-700 via-rose-500 to-indigo-700 bg-clip-text text-transparent drop-shadow-sm"
          style={{ fontFamily: 'var(--font-editorial)' }}
        >
          Trip planned
        </h1>
        <p className="text-sky-950/80 font-bold text-base sm:text-lg mt-3">
          <strong>{tripName}</strong> is encrypted, saved & ready in your suitcase collection!
        </p>

        <button
          type="button"
          onClick={onDone}
          className="mt-8 px-7 py-3 rounded-full bg-sky-900 hover:bg-sky-950 text-white font-extrabold text-sm shadow-xl transition cursor-pointer"
        >
          Go to Home Page →
        </button>
      </div>
    </div>
  );
}
