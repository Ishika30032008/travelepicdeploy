interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  dark?: boolean;
}

export function BrandLogo({ size = 'md', showTagline = false, dark = false }: BrandLogoProps) {
  const iconSize = size === 'sm' ? 36 : size === 'lg' ? 56 : 44;
  const textSize =
    size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-3xl sm:text-4xl' : 'text-xl';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 64 64"
        fill="none"
        role="img"
        aria-label="TRAVELEPIC Logo"
        className="shrink-0 drop-shadow-sm"
      >
        <defs>
          <linearGradient id="te-logo-grad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0ea5e9" />
            <stop offset="52%" stopColor="#14b8a6" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="18" fill="url(#te-logo-grad)" />
        <circle cx="30" cy="34" r="18" fill="#98EDFA" fillOpacity="0.95" stroke="#ffffff" strokeWidth="2.5" />
        <ellipse cx="30" cy="34" rx="8.5" ry="18" stroke="#0284c7" strokeWidth="1.8" fill="none" />
        <path d="M13 30h34M13 39h34" stroke="#0284c7" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M21 25c3-2 7-1 10 2s2 7-1 10-7 2-9-1c-2-3-2-8 0-11z" fill="#34d399" fillOpacity="0.9" />
        <path d="M35 37c3-1 6 1 7 4-1 3-4 4-7 2s-2-5 0-6z" fill="#10b981" fillOpacity="0.9" />
        <path d="M21 17c8-7 23-7 31 1" stroke="#fff" strokeWidth="2.2" strokeDasharray="3 3" strokeLinecap="round" />
        <path d="M56 12l-13.5 5.2 5 3.1 2.2 6L56 12z" fill="#fef08a" stroke="#0f172a" strokeWidth="1.15" strokeLinejoin="round" />
        <circle cx="15" cy="14" r="2.2" fill="#fde047" />
      </svg>
      <div className="leading-none">
        <div
          className={`font-extrabold tracking-tight ${textSize} ${
            dark ? 'text-white' : 'bg-gradient-to-r from-sky-700 via-teal-600 to-indigo-700 bg-clip-text text-transparent'
          }`}
          style={{ fontFamily: 'var(--font-display)' }}
        >
          TRAVEL<span className={dark ? 'text-yellow-200' : 'text-rose-500'}>EPIC</span>
        </div>
        {showTagline && (
          <p className={`text-[11px] font-semibold tracking-wider uppercase mt-0.5 ${dark ? 'text-sky-100' : 'text-slate-500'}`}>
            Dream · Map · Explore
          </p>
        )}
      </div>
    </div>
  );
}
