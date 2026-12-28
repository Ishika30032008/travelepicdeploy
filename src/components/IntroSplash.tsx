import { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';

interface IntroSplashProps {
  onComplete: () => void;
}

const SEQUENCE = [
  { id: 'bags', label: 'Travel Bags Packed!' },
  { id: 'pelican', label: 'Pelican Gliding By' },
  { id: 'turkey', label: 'Cheerful Turkey' },
  { id: 'flamingo', label: 'Tropical Flamingo' },
  { id: 'london', label: 'London Bridge' },
] as const;

function CloudSvg({ className = '', scale = 1 }: { className?: string; scale?: number }) {
  return (
    <svg
      width={180 * scale}
      height={84 * scale}
      viewBox="0 0 180 84"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M36 70h106c18 0 30-10 30-24 0-13-11-23-24-24-3-13-16-22-31-22-12 0-23 6-29 16-4-2-9-3-14-3-14 0-26 10-28 24-13 1-24 10-24 20 0 8 6 13 14 13z"
        fill="white"
        fillOpacity="0.93"
      />
      <path
        d="M38 66h102c15 0 26-7 27-18-3 8-13 13-25 13H40c-9 0-15-4-17-10 0 9 7 15 15 15z"
        fill="#dff7ff"
      />
    </svg>
  );
}

function IntroIcon({ id }: { id: (typeof SEQUENCE)[number]['id'] }) {
  switch (id) {
    case 'bags':
      return (
        <svg width="160" height="140" viewBox="0 0 160 140" fill="none" role="img" aria-label="Travel bags">
          {/* Tall teal suitcase */}
          <rect x="28" y="42" width="54" height="76" rx="10" fill="#14b8a6" stroke="#0f766e" strokeWidth="3" />
          <path d="M44 42V28a6 6 0 0 1 6-6h10a6 6 0 0 1 6 6v14" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />
          <rect x="38" y="54" width="34" height="6" rx="3" fill="#99f6e4" />
          <rect x="38" y="96" width="34" height="6" rx="3" fill="#99f6e4" />
          <circle cx="55" cy="77" r="10" fill="#fde047" stroke="#b45309" strokeWidth="2" />
          <circle cx="38" cy="122" r="5" fill="#0f172a" />
          <circle cx="72" cy="122" r="5" fill="#0f172a" />
          {/* Coral carry-on */}
          <rect x="74" y="62" width="60" height="56" rx="10" fill="#fb7185" stroke="#be123c" strokeWidth="3" />
          <path d="M92 62v-9a5 5 0 0 1 5-5h14a5 5 0 0 1 5 5v9" stroke="#0f172a" strokeWidth="4" />
          <path d="M92 62v56M116 62v56" stroke="#fecdd3" strokeWidth="3" />
          <rect x="97" y="83" width="14" height="10" rx="3" fill="#fff1f2" />
          <circle cx="85" cy="122" r="5" fill="#0f172a" />
          <circle cx="123" cy="122" r="5" fill="#0f172a" />
        </svg>
      );
    case 'pelican':
      return (
        <svg width="165" height="140" viewBox="0 0 165 140" fill="none" role="img" aria-label="Pelican">
          <ellipse cx="80" cy="90" rx="38" ry="26" fill="#f8fafc" stroke="#334155" strokeWidth="3" />
          <path d="M92 78c6-16 8-34 2-46-3-7-15-8-18 1-3 9 2 22 0 42" fill="#f8fafc" stroke="#334155" strokeWidth="3" />
          <circle cx="84" cy="36" r="13" fill="#f8fafc" stroke="#334155" strokeWidth="3" />
          <circle cx="89" cy="33" r="2.6" fill="#0f172a" />
          {/* Pelican bill & pouch */}
          <path d="M96 34l46 6-4 8-42-2V34z" fill="#fb923c" stroke="#9a3412" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M96 42c10 18 32 16 42 5l-42-5z" fill="#fde047" stroke="#ca8a04" strokeWidth="2" />
          {/* Wing */}
          <path d="M50 86c14-14 38-12 46 6-14 8-34 8-46-6z" fill="#cbd5e1" stroke="#475569" strokeWidth="2.5" />
          {/* Feet */}
          <path d="M72 114v12l-10 3M90 114v12l10 3" stroke="#ea580c" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'turkey':
      return (
        <svg width="165" height="140" viewBox="0 0 165 140" fill="none" role="img" aria-label="Turkey">
          {/* Tail feathers */}
          <ellipse cx="48" cy="70" rx="16" ry="30" transform="rotate(-48 48 70)" fill="#f97316" stroke="#7c2d12" strokeWidth="2" />
          <ellipse cx="64" cy="54" rx="16" ry="32" transform="rotate(-24 64 54)" fill="#facc15" stroke="#854d0e" strokeWidth="2" />
          <ellipse cx="83" cy="48" rx="16" ry="32" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2" />
          <ellipse cx="102" cy="54" rx="16" ry="32" transform="rotate(24 102 54)" fill="#f59e0b" stroke="#78350f" strokeWidth="2" />
          <ellipse cx="118" cy="70" rx="16" ry="30" transform="rotate(48 118 70)" fill="#ea580c" stroke="#7c2d12" strokeWidth="2" />
          {/* Body */}
          <circle cx="83" cy="88" r="28" fill="#78350f" stroke="#451a03" strokeWidth="3" />
          {/* Head */}
          <circle cx="83" cy="64" r="14" fill="#92400e" stroke="#451a03" strokeWidth="2.5" />
          <circle cx="78" cy="61" r="2.2" fill="#fff" />
          <circle cx="88" cy="61" r="2.2" fill="#fff" />
          <circle cx="78" cy="61" r="1" fill="#0f172a" />
          <circle cx="88" cy="61" r="1" fill="#0f172a" />
          {/* Beak & wattle */}
          <path d="M77 67l6 8 6-8H77z" fill="#facc15" stroke="#854d0e" strokeWidth="1.5" />
          <path d="M84 71c5 3 5 11 0 13-3-2-3-9 0-13z" fill="#e11d48" />
          {/* Legs */}
          <path d="M74 114v12M92 114v12M68 126h12M86 126h12" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'flamingo':
      return (
        <svg width="155" height="145" viewBox="0 0 155 145" fill="none" role="img" aria-label="Flamingo">
          {/* Long legs */}
          <path d="M76 86v44M66 130h16M86 86l12 18-16 12" stroke="#fb7185" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          {/* Body */}
          <ellipse cx="78" cy="76" rx="28" ry="18" fill="#f472b6" stroke="#be185d" strokeWidth="2.5" />
          <path d="M58 76c14-10 30-8 38 4-14 6-28 5-38-4z" fill="#fbcfe8" />
          {/* S-curved neck */}
          <path d="M98 70c18-12 12-40-4-44" stroke="#f472b6" strokeWidth="10" strokeLinecap="round" fill="none" />
          {/* Head */}
          <circle cx="94" cy="26" r="10" fill="#f472b6" stroke="#be185d" strokeWidth="2" />
          <circle cx="98" cy="24" r="2" fill="#0f172a" />
          {/* Beak */}
          <path d="M104 24l12 4-4 10-8-8v-6z" fill="#fef3c7" stroke="#0f172a" strokeWidth="1.5" />
          <path d="M112 27l4 1-4 10-2-5 2-6z" fill="#0f172a" />
        </svg>
      );
    case 'london':
      return (
        <svg width="210" height="140" viewBox="0 0 210 140" fill="none" role="img" aria-label="London Bridge">
          {/* Thames water */}
          <rect x="6" y="108" width="198" height="22" rx="11" fill="#0284c7" fillOpacity="0.6" />
          <path d="M24 118c16-4 32-4 48 0s32 4 48 0 32-4 48 0" stroke="#e0f2fe" strokeWidth="2.5" strokeLinecap="round" />
          {/* Left & right towers */}
          <rect x="52" y="42" width="24" height="68" fill="#cbd5e1" stroke="#334155" strokeWidth="2.5" />
          <path d="M49 42l15-24 15 24H49z" fill="#475569" stroke="#1e293b" strokeWidth="2" />
          <rect x="134" y="42" width="24" height="68" fill="#cbd5e1" stroke="#334155" strokeWidth="2.5" />
          <path d="M131 42l15-24 15 24h-30z" fill="#475569" stroke="#1e293b" strokeWidth="2" />
          {/* High walkways */}
          <rect x="76" y="50" width="58" height="8" fill="#0284c7" stroke="#1e293b" strokeWidth="2" />
          {/* Deck */}
          <rect x="12" y="92" width="186" height="9" rx="2" fill="#334155" />
          <path d="M14 92c14-14 26-26 38-36M196 92c-14-14-26-26-38-36" stroke="#0284c7" strokeWidth="3.5" />
          {/* Little windows */}
          <rect x="60" y="64" width="8" height="12" rx="4" fill="#38bdf8" />
          <rect x="142" y="64" width="8" height="12" rx="4" fill="#38bdf8" />
          {/* Flags */}
          <path d="M64 18v-8h10l-3 4 3 4H64zM146 18v-8h10l-3 4 3 4h-10z" fill="#e11d48" />
        </svg>
      );
  }
}

export function IntroSplash({ onComplete }: IntroSplashProps) {
  const [stage, setStage] = useState<'sky' | 'clouds' | 'globe' | 'sequence'>('sky');
  const [seqIndex, setSeqIndex] = useState(-1);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timers: number[] = [];

    if (stage === 'sky') {
      timers.push(window.setTimeout(() => setStage('clouds'), 600));
    } else if (stage === 'clouds') {
      timers.push(window.setTimeout(() => setStage('globe'), 1100));
    } else if (stage === 'globe') {
      timers.push(
        window.setTimeout(() => {
          setStage('sequence');
          setSeqIndex(0);
        }, 1250)
      );
    } else if (stage === 'sequence') {
      if (seqIndex >= 0 && seqIndex < SEQUENCE.length - 1) {
        timers.push(window.setTimeout(() => setSeqIndex((i) => i + 1), 1350));
      } else if (seqIndex === SEQUENCE.length - 1) {
        timers.push(window.setTimeout(() => onComplete(), 1450));
      }
    }

    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [stage, seqIndex, paused, onComplete]);

  const showClouds = stage !== 'sky';
  const showGlobe = stage === 'globe' || stage === 'sequence';
  const currentItem = stage === 'sequence' && seqIndex >= 0 ? SEQUENCE[seqIndex] : null;

  return (
    <div
      className={`fixed inset-0 z-50 overflow-hidden flex flex-col items-center justify-center select-none ${
        paused ? 'motion-paused' : ''
      }`}
      style={{ backgroundColor: '#98EDFA' }}
      aria-label="TRAVELEPIC welcome animation"
    >
      {/* Animated sky shimmer */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(255,255,255,0.48) 0%, rgba(152,237,250,0) 62%)',
        }}
      />

      {/* Animated clouds all over the screen */}
      {showClouds && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <div style={{ position: 'absolute', top: '6%', animation: 'cloudDrift 19s linear infinite' }}>
            <CloudSvg scale={1.15} />
          </div>
          <div style={{ position: 'absolute', top: '18%', left: '15%', animation: 'cloudDrift 24s linear -6s infinite' }}>
            <CloudSvg scale={0.85} />
          </div>
          <div style={{ position: 'absolute', top: '34%', left: '62%', animation: 'cloudDrift 22s linear -12s infinite' }}>
            <CloudSvg scale={1.25} />
          </div>
          <div style={{ position: 'absolute', top: '58%', left: '8%', animation: 'cloudDrift 26s linear -4s infinite' }}>
            <CloudSvg scale={1.05} />
          </div>
          <div style={{ position: 'absolute', top: '72%', left: '55%', animation: 'cloudDrift 20s linear -10s infinite' }}>
            <CloudSvg scale={1.3} />
          </div>
          <div style={{ position: 'absolute', top: '83%', left: '25%', animation: 'cloudDrift 23s linear -16s infinite' }}>
            <CloudSvg scale={0.95} />
          </div>
        </div>
      )}

      {/* Center rotating Globe */}
      <div className="relative flex flex-col items-center justify-center z-10 px-4">
        <div
          className="relative flex items-center justify-center transition-all duration-700"
          style={{
            opacity: showGlobe ? 1 : 0,
            transform: showGlobe ? 'scale(1)' : 'scale(0.45)',
          }}
        >
          {/* Soft atmospheric halo */}
          <div
            className="absolute w-72 h-72 sm:w-88 sm:h-88 rounded-full blur-2xl opacity-55"
            style={{ background: 'radial-gradient(circle, #ffffff, #38bdf8 60%, transparent 75%)' }}
          />
          <svg
            width="230"
            height="230"
            viewBox="0 0 220 220"
            fill="none"
            role="img"
            aria-label="Rotating Earth Globe"
            className="relative drop-shadow-2xl"
            style={{ animation: showGlobe ? 'spinGlobe 1.4s ease-out forwards' : undefined }}
          >
            <defs>
              <clipPath id="intro-globe-clip">
                <circle cx="110" cy="110" r="88" />
              </clipPath>
              <radialGradient id="ocean-grad" cx="38%" cy="32%" r="72%">
                <stop offset="0%" stopColor="#67e8f9" />
                <stop offset="55%" stopColor="#0ea5e9" />
                <stop offset="100%" stopColor="#0369a1" />
              </radialGradient>
            </defs>

            <circle cx="110" cy="110" r="88" fill="url(#ocean-grad)" stroke="#ffffff" strokeWidth="5" />

            {/* Moving continents inside clipped circle */}
            <g clipPath="url(#intro-globe-clip)">
              <g style={{ animation: 'meridianSpin 6s linear infinite alternate' }}>
                <path
                  d="M42 74c12-16 32-18 46-6 9 8 2 22-8 30-10 8-8 24 4 32 8 6-6 26-22 20-16-6-28-24-26-44 1-11 0-22 6-32z"
                  fill="#34d399"
                />
                <path
                  d="M116 58c18-10 44-4 54 14 8 15-4 28-14 34-8 5-10 14-4 24 8 12-4 32-22 28-14-4-20-20-14-36 4-12-8-18-10-32-2-14-2-26 10-32z"
                  fill="#22c55e"
                />
                <path
                  d="M142 138c10-4 22 0 26 10 4 10-4 22-16 22-12 0-18-10-16-20 1-5 2-10 6-12z"
                  fill="#4ade80"
                />
              </g>
              {/* Longitude / latitude grid lines */}
              <ellipse cx="110" cy="110" rx="44" ry="88" stroke="#e0f2fe" strokeOpacity="0.45" strokeWidth="2" />
              <ellipse cx="110" cy="110" rx="76" ry="88" stroke="#e0f2fe" strokeOpacity="0.28" strokeWidth="1.6" />
              <path d="M22 110h176M32 72h156M32 148h156" stroke="#e0f2fe" strokeOpacity="0.45" strokeWidth="2" />
            </g>

            {/* Gloss highlight */}
            <ellipse cx="78" cy="68" rx="34" ry="20" transform="rotate(-24 78 68)" fill="white" fillOpacity="0.28" />

            {/* Orbiting mini plane */}
            <g transform="translate(184, 52) rotate(36)">
              <path d="M0 -10L9 8L0 4L-9 8L0 -10Z" fill="#fde047" stroke="#0f172a" strokeWidth="1.5" />
            </g>
          </svg>
        </div>

        {/* One-by-one appearing & disappearing icons */}
        <div className="h-44 mt-2 flex flex-col items-center justify-center">
          {currentItem && (
            <div
              key={currentItem.id}
              className="flex flex-col items-center"
              style={{ animation: 'popShow 1.32s cubic-bezier(0.22, 1, 0.36, 1) forwards' }}
            >
              <div className="drop-shadow-xl">
                <IntroIcon id={currentItem.id} />
              </div>
              <span className="mt-1 px-4 py-1 rounded-full bg-white/85 backdrop-blur-sm text-sky-900 font-bold text-sm shadow-md border border-white">
                {currentItem.label}
              </span>
            </div>
          )}
        </div>

        <h1
          className="text-3xl sm:text-5xl font-extrabold tracking-tight text-sky-950 drop-shadow-sm transition-opacity duration-500"
          style={{ fontFamily: 'var(--font-display)', opacity: stage === 'sky' ? 0.5 : 1 }}
        >
          TRAVEL<span className="text-rose-500">EPIC</span>
        </h1>
        <p className="text-sky-900/80 font-semibold text-sm sm:text-base mt-1">
          Your world, mapped with wonder.
        </p>

        {/* Sequence progress dots */}
        <div className="flex items-center gap-2 mt-5" aria-hidden="true">
          {SEQUENCE.map((s, idx) => (
            <span
              key={s.id}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === seqIndex
                  ? 'w-7 bg-rose-500'
                  : idx < seqIndex
                  ? 'w-2 bg-sky-700'
                  : 'w-2 bg-white/70'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Controls: Pause (WCAG 2.2.2) and Skip Intro */}
      <div className="fixed bottom-6 right-6 z-20 flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/80 hover:bg-white text-sky-900 text-xs font-bold shadow-md border border-white transition cursor-pointer"
        >
          {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
          {paused ? 'Play' : 'Pause'}
        </button>
        <button
          type="button"
          onClick={onComplete}
          className="px-4 py-2 rounded-full bg-sky-900/90 hover:bg-sky-950 text-white text-xs font-bold shadow-md transition cursor-pointer"
        >
          Skip Intro →
        </button>
      </div>
    </div>
  );
}
