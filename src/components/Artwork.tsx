import type { CountryTheme, Gender } from '../types';

export function SuitcaseSvg({
  color,
  accent,
  label,
  className = '',
}: {
  color: string;
  accent: string;
  label?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 180 156" fill="none" className={className} aria-hidden="true">
      {/* Telescoping handle */}
      <path d="M64 36V18a8 8 0 0 1 8-8h36a8 8 0 0 1 8 8v18" stroke="#334155" strokeWidth="7" strokeLinecap="round" />
      <rect x="76" y="6" width="28" height="10" rx="5" fill="#0f172a" />
      {/* Wheels */}
      <circle cx="44" cy="144" r="9" fill="#1e293b" />
      <circle cx="44" cy="144" r="4" fill="#94a3b8" />
      <circle cx="136" cy="144" r="9" fill="#1e293b" />
      <circle cx="136" cy="144" r="4" fill="#94a3b8" />
      {/* Main bag body */}
      <rect x="18" y="34" width="144" height="106" rx="22" fill={color} stroke="rgba(15,23,42,0.18)" strokeWidth="3" />
      {/* Soft top gloss */}
      <rect x="26" y="42" width="128" height="22" rx="11" fill="white" fillOpacity="0.22" />
      {/* Straps */}
      <rect x="46" y="34" width="14" height="106" fill={accent} fillOpacity="0.88" />
      <rect x="120" y="34" width="14" height="106" fill={accent} fillOpacity="0.88" />
      {/* Corner guards */}
      <path d="M18 56a22 22 0 0 1 22-22h4v18H18v4zM162 56a22 22 0 0 0-22-22h-4v18h26v4z" fill="rgba(15,23,42,0.14)" />
      {/* Cute luggage tag */}
      <g transform="translate(128, 30) rotate(12)">
        <line x1="0" y1="0" x2="8" y2="18" stroke="#fef08a" strokeWidth="2.5" />
        <rect x="-2" y="16" width="22" height="30" rx="5" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.8" />
        <circle cx="9" cy="22" r="2.5" fill="#0f172a" />
      </g>
      {/* Travel sticker circle */}
      <circle cx="33" cy="108" r="10" fill="#fde047" stroke="#ffffff" strokeWidth="2" />
      <path d="M29 108l4-4 4 4-4 4-4-4z" fill="#ea580c" />
      {/* Center destination badge */}
      {label && (
        <g>
          <rect x="52" y="72" width="76" height="30" rx="10" fill="white" fillOpacity="0.95" />
          <text
            x="90"
            y="91"
            textAnchor="middle"
            fill="#0f172a"
            fontSize="11.5"
            fontWeight="800"
            style={{ fontFamily: 'Outfit, sans-serif' }}
          >
            {label.length > 10 ? `${label.slice(0, 9)}…` : label}
          </text>
        </g>
      )}
    </svg>
  );
}

export function GenderedPlaneSvg({ gender }: { gender: Gender }) {
  return (
    <svg viewBox="0 0 240 120" fill="none" role="img" aria-label={
      gender === 'female' ? 'Girl flying in a plane' : gender === 'male' ? 'Boy flying in a plane' : 'Plane flying across the map'
    } className="w-56 sm:w-64 drop-shadow-2xl">
      {/* Smoke puffs behind */}
      <circle cx="28" cy="64" r="12" fill="white" fillOpacity="0.72" />
      <circle cx="48" cy="68" r="9" fill="white" fillOpacity="0.82" />
      <circle cx="14" cy="58" r="7" fill="white" fillOpacity="0.52" />

      {/* Back wing */}
      <path d="M110 58L94 26h22l32 32H110z" fill="#38bdf8" stroke="#0369a1" strokeWidth="2.5" strokeLinejoin="round" />

      {/* Tail fin */}
      <path d="M62 56L52 24h22l22 32H62z" fill="#fb7185" stroke="#be123c" strokeWidth="2.5" strokeLinejoin="round" />

      {/* Fuselage */}
      <path
        d="M58 58h118c26 0 46 8 46 18s-20 18-46 18H84c-18 0-30-10-30-22 0-8 2-14 4-14z"
        fill="#f8fafc"
        stroke="#0f172a"
        strokeWidth="3"
      />
      {/* Stripe */}
      <path d="M64 78h154c-4 5-14 8-28 8H72c-5 0-8-4-8-8z" fill="#0ea5e9" />

      {/* Cockpit opening + Gendered passenger! */}
      {gender === 'female' && (
        <g transform="translate(132, 22)">
          {/* Girl flowing ponytail */}
          <path d="M-2 22c-10-2-18 6-22 2 2-10 12-14 22-10" fill="#7c2d12" />
          {/* Head */}
          <circle cx="12" cy="20" r="13" fill="#fed7aa" stroke="#9a3412" strokeWidth="2" />
          {/* Hair bang & headband */}
          <path d="M-1 18c2-11 22-12 26-2-8-3-16-2-26 2z" fill="#7c2d12" />
          <path d="M0 16c6-5 18-5 24 0" stroke="#ec4899" strokeWidth="3.5" strokeLinecap="round" />
          {/* Eyes & happy smile */}
          <circle cx="17" cy="20" r="1.8" fill="#0f172a" />
          <path d="M13 26c3 2 6 2 8-1" stroke="#be123c" strokeWidth="1.8" strokeLinecap="round" />
          {/* Scarf */}
          <path d="M2 31h20l-6 9H2z" fill="#f43f5e" />
          <path d="M2 34c-10 0-16 6-22 4" stroke="#f43f5e" strokeWidth="4.5" strokeLinecap="round" />
        </g>
      )}
      {gender === 'male' && (
        <g transform="translate(132, 22)">
          {/* Head */}
          <circle cx="12" cy="20" r="13" fill="#fed7aa" stroke="#9a3412" strokeWidth="2" />
          {/* Hair + aviator cap */}
          <path d="M-1 18c2-12 24-12 26-1-7-4-17-3-26 1z" fill="#334155" />
          <path d="M-1 17h26" stroke="#f59e0b" strokeWidth="3.5" />
          <circle cx="10" cy="17" r="3.8" fill="#38bdf8" stroke="#78350f" strokeWidth="1.5" />
          <circle cx="18" cy="17" r="3.8" fill="#38bdf8" stroke="#78350f" strokeWidth="1.5" />
          {/* Eye & smile */}
          <circle cx="17" cy="22" r="1.7" fill="#0f172a" />
          <path d="M13 27c3 2 6 2 8-1" stroke="#9a3412" strokeWidth="1.8" strokeLinecap="round" />
          {/* Blue scarf */}
          <path d="M2 31h20l-5 8H2z" fill="#2563eb" />
          <path d="M2 34c-10 0-16 5-22 3" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" />
        </g>
      )}
      {gender === 'third' && (
        <g transform="translate(128, 44)">
          <rect x="0" y="0" width="38" height="16" rx="8" fill="#7dd3fc" stroke="#0284c7" strokeWidth="2" />
          <path d="M8 5h18" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.8" />
        </g>
      )}

      {/* Cockpit rim */}
      <path d="M116 58c4-10 48-10 52 0" stroke="#0f172a" strokeWidth="3" fill="none" />

      {/* Front wing */}
      <path d="M106 80l-12 28h28l34-28h-50z" fill="#0ea5e9" stroke="#0369a1" strokeWidth="2.5" strokeLinejoin="round" />

      {/* Windows */}
      <circle cx="90" cy="70" r="4.5" fill="#bae6fd" stroke="#0369a1" strokeWidth="1.5" />
      <circle cx="105" cy="70" r="4.5" fill="#bae6fd" stroke="#0369a1" strokeWidth="1.5" />
      <circle cx="182" cy="70" r="4.5" fill="#bae6fd" stroke="#0369a1" strokeWidth="1.5" />
      <circle cx="196" cy="70" r="4.5" fill="#bae6fd" stroke="#0369a1" strokeWidth="1.5" />

      {/* Propeller blur */}
      <ellipse cx="224" cy="76" rx="5" ry="22" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" fillOpacity="0.7" />
      <circle cx="222" cy="76" r="5" fill="#fb7185" stroke="#0f172a" strokeWidth="1.5" />
    </svg>
  );
}

export function WorldMapBg() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-gradient-to-br from-sky-200 via-cyan-100 to-indigo-100" aria-hidden="true">
      {/* Subtle latitude/longitude grid */}
      <svg viewBox="0 0 1440 800" className="w-full h-full object-cover opacity-90" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="wm-land" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6ee7b7" />
            <stop offset="55%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#2dd4bf" />
          </linearGradient>
        </defs>
        {[120, 260, 400, 540, 680].map((y) => (
          <line key={y} x1="0" y1={y} x2="1440" y2={y} stroke="#0284c7" strokeOpacity="0.12" strokeDasharray="6 8" />
        ))}
        {[180, 360, 540, 720, 900, 1080, 1260].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="800" stroke="#0284c7" strokeOpacity="0.12" strokeDasharray="6 8" />
        ))}
        {/* Stylized world continents */}
        <g fill="url(#wm-land)" fillOpacity="0.58" stroke="#0f766e" strokeOpacity="0.25" strokeWidth="2">
          {/* North America */}
          <path d="M120 140c60-35 160-45 235-10 35 18 55 58 25 98-25 34-62 32-84 62-18 24-22 60-45 78-28 22-56-6-62-42-8-46-52-52-76-88-20-32-24-76 7-98z" />
          {/* South America */}
          <path d="M300 412c46-22 98 10 112 58 14 52-22 104-38 156-10 34-18 82-46 84-26 2-32-44-34-84-2-48-28-92-26-138 2-34 10-64 32-76z" />
          {/* Europe */}
          <path d="M620 140c45-24 128-28 168 4 22 18 14 54-12 70-26 16-44 10-66 26-26 18-62 22-86-2-22-22-26-84-4-98z" />
          {/* Africa */}
          <path d="M652 290c54-20 124 8 154 58 24 40 2 90-14 134-18 52-22 126-66 130-42 4-54-56-68-102-14-48-44-84-40-134 2-38 10-74 34-86z" />
          {/* Asia */}
          <path d="M810 130c94-36 226-38 332 4 60 24 110 78 96 136-14 58-72 78-118 106-38 24-56 70-98 78-44 8-70-36-96-66-32-38-88-34-116-74-30-44-42-154 0-184z" />
          {/* Australia */}
          <path d="M1110 490c48-24 116-14 142 28 24 40-2 94-44 108-46 16-102-6-114-48-10-34-10-74 16-88z" />
        </g>

        {/* Animated flight arcs */}
        <g fill="none" stroke="#0284c7" strokeWidth="2.5" strokeDasharray="8 8" strokeOpacity="0.55">
          <path d="M270 250 Q 480 90 695 215" />
          <path d="M695 215 Q 840 165 980 285" />
          <path d="M980 285 Q 1120 350 1190 540" />
          <path d="M350 510 Q 520 420 715 415" />
        </g>
        {/* City pin pulses */}
        {[
          [270, 250],
          [695, 215],
          [980, 285],
          [1190, 540],
          [350, 510],
          [715, 415],
        ].map(([cx, cy], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r="10" fill="#fb7185" fillOpacity="0.28" className="anim-sparkle" />
            <circle cx={cx} cy={cy} r="5" fill="#e11d48" stroke="#fff" strokeWidth="2" />
          </g>
        ))}
      </svg>
    </div>
  );
}

export function WatercolorThemeBackdrop({ theme }: { theme: CountryTheme }) {
  return (
    <div
      className="fixed inset-0 -z-10 overflow-hidden transition-all duration-1000"
      style={{ background: theme.bgGradient }}
      aria-hidden="true"
    >
      {/* Watercolor soft pigment washes */}
      <div
        className="absolute -top-24 -left-24 w-[460px] h-[460px] rounded-full blur-3xl anim-watercolor"
        style={{ backgroundColor: theme.swatch[0] || '#bae6fd' }}
      />
      <div
        className="absolute top-1/4 -right-24 w-[420px] h-[420px] rounded-full blur-3xl anim-watercolor"
        style={{ backgroundColor: theme.swatch[1] || '#fbcfe8', animationDelay: '-4s' }}
      />
      <div
        className="absolute -bottom-24 left-1/4 w-[520px] h-[360px] rounded-full blur-3xl anim-watercolor"
        style={{ backgroundColor: theme.swatch[2] || '#a7f3d0', animationDelay: '-7s' }}
      />

      {/* Dramatic watercolor landscape silhouette along bottom */}
      <svg
        viewBox="0 0 1440 340"
        className="absolute bottom-0 left-0 right-0 w-full h-[36vh] object-cover opacity-55 pointer-events-none"
        preserveAspectRatio="xMidYMax slice"
      >
        {/* Distant mountains */}
        <path
          d="M0 240 L180 120 L340 210 L540 90 L760 220 L980 105 L1180 190 L1320 115 L1440 195 L1440 340 L0 340 Z"
          fill={theme.swatch[0] || '#98EDFA'}
          fillOpacity="0.65"
        />
        {/* Country-specific monument silhouettes */}
        {theme.key === 'india' && (
          <g fill={theme.accentColor} fillOpacity="0.22">
            {/* Taj Mahal */}
            <path d="M580 265h160v50H580zM615 265c0-38 22-62 45-78 23 16 45 40 45 78H615zM560 205h12v110h-12zM748 205h12v110h-12z" />
            {/* Elephant silhouette */}
            <path d="M190 285c0-20 18-32 42-32s34 10 38 26c6 2 10 14 4 22l-4-12-10 26h-10v-18h-20v18h-10v-18h-12v18h-12l-6-30z" />
            {/* Camel silhouette */}
            <path d="M1120 278c10-22 28-22 36-4 12-14 26-10 32 8 10 0 18-16 26-16 6 0 10 8 6 16l-6 26h-8l2-18h-16l-2 18h-8l2-18h-22l-4 18h-8l4-30h-34z" />
          </g>
        )}
        {theme.key === 'uk' && (
          <g fill={theme.accentColor} fillOpacity="0.22">
            {/* Tower Bridge */}
            <rect x="440" y="160" width="28" height="150" />
            <path d="M434 160l20-36 20 36h-40z" />
            <rect x="640" y="160" width="28" height="150" />
            <path d="M634 160l20-36 20 36h-40z" />
            <rect x="468" y="185" width="172" height="12" />
            {/* Castle turrets */}
            <path d="M1040 200h160v110h-160zM1050 165l18-30 18 30v35h-36zM1154 150l20-38 20 38v50h-40z" />
          </g>
        )}
        {theme.key === 'usa' && (
          <g fill={theme.accentColor} fillOpacity="0.22">
            {/* NYC Skyline */}
            <rect x="200" y="180" width="38" height="140" />
            <rect x="248" y="120" width="44" height="200" />
            <path d="M266 120V80h8v40z" />
            <rect x="302" y="160" width="52" height="160" />
            {/* Washington Monument */}
            <path d="M1060 310l12-190 12 190h-24z" />
            {/* Statue of Liberty silhouette */}
            <path d="M880 310v-78h22v78h-22zM884 232v-42l-10-34 8-2 10 28 8-12 6 6-4 56h-18z" />
          </g>
        )}
        {theme.key === 'france' && (
          <g fill={theme.accentColor} fillOpacity="0.22">
            {/* Eiffel Tower */}
            <path d="M660 310l40-190h16l40 190h-26l-10-50h-24l-10 50h-26zm34-94h28l-14-60-14 60z" />
            {/* Hot air balloons */}
            <circle cx="340" cy="110" r="24" />
            <circle cx="1080" cy="130" r="20" />
          </g>
        )}
        {theme.key === 'japan' && (
          <g fill={theme.accentColor} fillOpacity="0.22">
            {/* Mt. Fuji */}
            <path d="M480 280L680 110L740 110L940 280Z" />
            {/* Torii Gate */}
            <rect x="1080" y="210" width="12" height="100" />
            <rect x="1156" y="210" width="12" height="100" />
            <rect x="1060" y="198" width="128" height="14" rx="4" />
            <rect x="1070" y="224" width="108" height="8" rx="3" />
          </g>
        )}
        {theme.key === 'egypt' && (
          <g fill={theme.accentColor} fillOpacity="0.24">
            <path d="M440 295L580 120L720 295Z" />
            <path d="M660 295L770 160L880 295Z" />
            <path d="M840 295L920 205L1000 295Z" />
          </g>
        )}
        {/* Gently flowing watercolor river */}
        <path
          d="M0 285 Q 320 245 720 285 T 1440 278 L1440 340 L0 340 Z"
          fill="#38bdf8"
          fillOpacity="0.3"
        />
      </svg>

      {/* Soaring birds to neutralize pastel tones with dramatic movement */}
      <svg viewBox="0 0 80 30" className="absolute top-20 left-0 w-16 text-slate-700/40 anim-bird" fill="none">
        <path d="M4 18c8-10 18-10 26 0 8-10 18-10 26 0" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      <svg
        viewBox="0 0 80 30"
        className="absolute top-36 left-0 w-12 text-slate-700/30 anim-bird"
        style={{ animationDelay: '-5s', animationDuration: '18s' }}
        fill="none"
      >
        <path d="M4 18c8-10 18-10 26 0 8-10 18-10 26 0" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>

      {/* Soft sparkles */}
      <div className="absolute top-28 right-16 w-3 h-3 rounded-full bg-white/90 anim-sparkle" />
      <div className="absolute bottom-36 left-14 w-2.5 h-2.5 rounded-full bg-amber-200/90 anim-sparkle" style={{ animationDelay: '-1.2s' }} />
    </div>
  );
}
