import {
  CalendarDays,
  CheckCircle2,
  MapPin,
  Plane,
  Plus,
  Sparkles,
  Strikethrough,
  TicketCheck,
  Wallet,
} from 'lucide-react';
import type { Trip, UserProfile } from '../types';
import { formatCurrency, formatShortDate } from '../utils/routeOptimizer';
import { BrandLogo } from './BrandLogo';
import { TripCalendar } from './TripCalendar';

interface HomepageProps {
  profile: UserProfile;
  trips: Trip[];
  onPlanNewTrip: () => void;
  onOpenTripSummary: (tripId: string) => void;
  onTogglePlaceBooked: (tripId: string, placeId: string) => void;
  onToggleStrikeTrip: (tripId: string) => void;
  onToggleCompleteTrip: (tripId: string) => void;
}

export function Homepage({
  profile,
  trips,
  onPlanNewTrip,
  onOpenTripSummary,
  onTogglePlaceBooked,
  onToggleStrikeTrip,
  onToggleCompleteTrip,
}: HomepageProps) {
  const upcomingTrips = trips
    .filter((t) => !t.completed)
    .sort((a, b) => (a.startDate || '').localeCompare(b.startDate || ''));
  const completedTrips = trips.filter((t) => t.completed);
  const nextTrip = upcomingTrips[0];

  // Empty State: Default airplane theme background with exact requested copy + '+' button
  if (trips.length === 0) {
    return (
      <main className="flex-1 min-h-screen relative overflow-hidden flex flex-col justify-between p-6 sm:p-10 bg-gradient-to-br from-sky-300 via-cyan-100 to-indigo-100">
        {/* Airplane themed background artwork */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <svg viewBox="0 0 1200 720" className="w-full h-full object-cover opacity-65" preserveAspectRatio="xMidYMid slice">
            {/* Clouds */}
            <path d="M80 180h180c24 0 42-16 42-36 0-19-16-35-38-36-7-22-28-36-52-36-21 0-40 11-49 28-8-4-16-5-24-5-25 0-45 18-48 41-19 2-33 15-33 30 0 8 9 14 22 14z" fill="white" fillOpacity="0.88" />
            <path d="M820 140h210c28 0 48-18 48-40 0-21-18-39-44-40-8-25-32-42-60-42-24 0-46 13-57 32-9-4-18-6-28-6-29 0-52 21-56 47-22 3-38 17-38 34 0 8 10 15 25 15z" fill="white" fillOpacity="0.85" />
            <path d="M620 560h250c32 0 56-22 56-48 0-24-20-45-50-46-10-28-36-46-68-46-28 0-52 14-64 36-10-5-20-7-31-7-32 0-58 24-62 54-26 3-44 19-44 38 0 10 13 19 33 19z" fill="white" fillOpacity="0.82" />
            {/* Flight dotted trajectory */}
            <path d="M-40 600 Q 340 460 640 290 T 1260 110" stroke="#0284c7" strokeWidth="4" strokeDasharray="12 12" fill="none" strokeOpacity="0.55" />
          </svg>

          {/* Soaring centerpiece airplane silhouette */}
          <div className="absolute top-[16%] right-[12%] anim-float">
            <svg width="240" height="120" viewBox="0 0 240 120" fill="none" className="drop-shadow-xl opacity-90">
              <path d="M220 26L14 68l66 16 14 26 24-18 52 22 50-88z" fill="#ffffff" stroke="#0284c7" strokeWidth="3" strokeLinejoin="round" />
              <path d="M80 84l140-58-126 64-14-6z" fill="#bae6fd" />
            </svg>
          </div>
          <div className="absolute bottom-[14%] left-[8%] anim-float-side opacity-75">
            <svg width="110" height="60" viewBox="0 0 110 60" fill="none">
              <path d="M98 16L10 34l32 8 6 12 12-9 24 10 14-39z" fill="#ffffff" stroke="#0369a1" strokeWidth="2" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        <header className="relative z-10 flex items-center justify-between pr-12 lg:pr-0">
          <BrandLogo size="md" showTagline />
          <div className="hidden sm:inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/75 backdrop-blur-md text-sky-900 font-bold text-xs border border-white shadow-sm">
            Welcome aboard, {profile.name.split(' ')[0]}!
          </div>
        </header>

        <section className="relative z-10 flex-1 flex flex-col items-center justify-center text-center max-w-2xl mx-auto py-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 text-sky-700 font-extrabold text-xs uppercase tracking-wider mb-5 shadow-sm border border-white">
            <Plane className="w-4 h-4 text-rose-500" />
            Ready for Takeoff
          </div>
          <h1
            className="text-4xl sm:text-6xl font-extrabold text-sky-950 leading-tight drop-shadow-sm"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Fasten your seat belt and plan a new trip
          </h1>
          <p className="mt-4 text-sky-900/80 font-semibold text-base sm:text-lg max-w-lg">
            Tap the plus button to paint your destination canvas, pin every landmark on a live map, get smart suggestions, and estimate your budget.
          </p>

          <button
            type="button"
            onClick={onPlanNewTrip}
            aria-label="Plan a new trip"
            className="mt-9 group relative w-24 h-24 rounded-full bg-gradient-to-br from-rose-500 via-pink-500 to-amber-400 text-white shadow-[0_18px_45px_rgba(225,29,72,0.42)] hover:scale-110 active:scale-95 transition-all flex items-center justify-center border-4 border-white cursor-pointer"
          >
            <span className="absolute -inset-2 rounded-full border-2 border-white/70 animate-ping opacity-40" aria-hidden="true" />
            <Plus className="w-12 h-12 stroke-[3]" />
          </button>
          <span className="mt-4 text-xs font-extrabold uppercase tracking-widest text-sky-900/75">
            Start Planning
          </span>
        </section>

        <footer className="relative z-10 text-center text-xs font-semibold text-sky-900/65">
          Your private travel vault is active and encrypted.
        </footer>
      </main>
    );
  }

  const nextTripCost = nextTrip
    ? nextTrip.expenses.reduce((sum, r) => sum + r.quantity * r.unitCost, 0)
    : 0;
  const bookedPlacesCount = nextTrip ? nextTrip.places.filter((p) => p.booked).length : 0;

  return (
    <main className="flex-1 min-h-screen p-5 sm:p-8 overflow-y-auto bg-gradient-to-br from-[#e6f7ff] via-[#f4fbff] to-[#fef4f8]">
      <header className="flex flex-wrap items-center justify-between gap-4 mb-7 pr-14 lg:pr-0">
        <div>
          <BrandLogo size="sm" />
          <h1 className="text-2xl sm:text-3xl font-extrabold text-sky-950 mt-2">
            Welcome back, {profile.name.split(' ')[0]} <span aria-hidden="true">✈️</span>
          </h1>
          <p className="text-sm text-slate-600">Here’s your upcoming adventure summary and travel calendar.</p>
        </div>

        <button
          type="button"
          onClick={onPlanNewTrip}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-500 hover:brightness-105 text-white font-extrabold text-sm shadow-lg transition cursor-pointer"
        >
          <Plus className="w-4.5 h-4.5 stroke-[2.8]" />
          Plan a New Trip
        </button>
      </header>

      {/* Upcoming Trip Summary */}
      {nextTrip ? (
        <section className="rounded-[2rem] bg-gradient-to-br from-sky-600 via-teal-600 to-indigo-700 text-white p-6 sm:p-8 shadow-xl relative overflow-hidden mb-7">
          <div className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-white/10 blur-2xl pointer-events-none" />
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-xs font-extrabold uppercase tracking-wider mb-3">
                <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
                Upcoming Trip
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                {nextTrip.title || nextTrip.att}
              </h2>
              <p className="text-sky-100 font-semibold mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="w-4 h-4" />
                  {formatShortDate(nextTrip.startDate)} – {formatShortDate(nextTrip.endDate)} ({nextTrip.days} days)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4" />
                  {nextTrip.country}
                </span>
              </p>

              {/* Stats strip */}
              <div className="grid grid-cols-3 gap-3 mt-5 max-w-md">
                <div className="rounded-2xl bg-white/15 backdrop-blur-sm p-3 border border-white/20">
                  <div className="text-2xl font-extrabold">{nextTrip.places.length}</div>
                  <div className="text-[11px] font-bold text-sky-100">Places to visit</div>
                </div>
                <div className="rounded-2xl bg-white/15 backdrop-blur-sm p-3 border border-white/20">
                  <div className="text-2xl font-extrabold">{bookedPlacesCount}</div>
                  <div className="text-[11px] font-bold text-sky-100">Places booked</div>
                </div>
                <div className="rounded-2xl bg-white/15 backdrop-blur-sm p-3 border border-white/20">
                  <div className="text-xl sm:text-2xl font-extrabold truncate">
                    {formatCurrency(nextTripCost, nextTrip.currency)}
                  </div>
                  <div className="text-[11px] font-bold text-sky-100 inline-flex items-center gap-1">
                    <Wallet className="w-3 h-3" /> Est. cost
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 lg:min-w-[260px]">
              <button
                type="button"
                onClick={() => onOpenTripSummary(nextTrip.id)}
                className="px-5 py-3 rounded-2xl bg-white text-sky-900 font-extrabold text-sm shadow-lg hover:bg-sky-50 transition cursor-pointer"
              >
                Open Full Summary & Countdown →
              </button>
              <button
                type="button"
                onClick={() => onToggleCompleteTrip(nextTrip.id)}
                className="px-5 py-2.5 rounded-2xl bg-white/15 hover:bg-white/25 text-white font-bold text-xs border border-white/30 transition cursor-pointer inline-flex items-center justify-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                Mark Trip as Completed
              </button>
            </div>
          </div>

          {/* Interactive places booked checklist */}
          {nextTrip.places.length > 0 && (
            <div className="relative z-10 mt-6 pt-5 border-t border-white/20">
              <div className="text-xs font-extrabold uppercase tracking-wider text-sky-100 mb-2.5 flex items-center gap-1.5">
                <TicketCheck className="w-4 h-4" />
                Tap any place to toggle booked status
              </div>
              <div className="flex flex-wrap gap-2">
                {nextTrip.places.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => onTogglePlaceBooked(nextTrip.id, p.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition cursor-pointer border ${
                      p.booked
                        ? 'bg-emerald-400/90 text-emerald-950 border-emerald-200'
                        : 'bg-white/15 text-white border-white/30 hover:bg-white/25'
                    }`}
                  >
                    {p.booked ? '✓' : '○'} {p.name}
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>
      ) : (
        <section className="rounded-[2rem] bg-gradient-to-r from-sky-200 via-cyan-100 to-pink-100 p-6 sm:p-8 border border-white shadow-md mb-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-sky-950">
              Fasten your seat belt and plan a new trip
            </h2>
            <p className="text-sm text-sky-900/75 mt-1">
              All your previous trips are completed! Ready for a brand-new destination?
            </p>
          </div>
          <button
            type="button"
            onClick={onPlanNewTrip}
            aria-label="Plan a new trip"
            className="w-16 h-16 rounded-full bg-rose-500 hover:bg-rose-600 text-white shadow-lg flex items-center justify-center shrink-0 cursor-pointer transition hover:scale-105"
          >
            <Plus className="w-8 h-8 stroke-[3]" />
          </button>
        </section>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
        {/* Interactive Calendar */}
        <div className="xl:col-span-3">
          <TripCalendar trips={trips} onSelectTrip={onOpenTripSummary} />
        </div>

        {/* Completed Trips Dashboard */}
        <section className="xl:col-span-2 bg-white/85 backdrop-blur-md rounded-3xl p-5 sm:p-6 border border-white shadow-lg flex flex-col">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white flex items-center justify-center shadow-sm">
              <CheckCircle2 className="w-4.5 h-4.5" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-sky-950 leading-tight">Completed Trips Dashboard</h2>
              <p className="text-xs text-slate-500">Strike completed trips off your travel bucket list</p>
            </div>
          </div>

          {completedTrips.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-8 px-4 rounded-2xl bg-slate-50/80 border border-dashed border-slate-200">
              <span className="text-3xl mb-2" aria-hidden="true">🧳</span>
              <p className="text-sm font-bold text-slate-700">No completed trips yet</p>
              <p className="text-xs text-slate-500 mt-1">
                Mark an upcoming trip as completed to track your memories here and strike it off!
              </p>
            </div>
          ) : (
            <ul className="space-y-2.5">
              {completedTrips.map((trip) => (
                <li
                  key={trip.id}
                  className="rounded-2xl p-3.5 bg-gradient-to-r from-emerald-50/80 to-white border border-emerald-100 flex items-center justify-between gap-3"
                >
                  <button
                    type="button"
                    onClick={() => onOpenTripSummary(trip.id)}
                    className={`text-left min-w-0 flex-1 cursor-pointer ${trip.struckOut ? 'trip-struck' : ''}`}
                  >
                    <div className="font-extrabold text-sm text-sky-950 truncate flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: trip.bagColor }} />
                      {trip.title || trip.att}
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5 pl-5">
                      {formatShortDate(trip.startDate)} · {trip.places.length} places
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleStrikeTrip(trip.id)}
                    title={trip.struckOut ? 'Restore from strike-off' : 'Strike off list'}
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-bold transition cursor-pointer shrink-0 ${
                      trip.struckOut
                        ? 'bg-rose-100 text-rose-700 hover:bg-rose-200'
                        : 'bg-slate-100 text-slate-700 hover:bg-rose-50 hover:text-rose-600'
                    }`}
                  >
                    <Strikethrough className="w-3.5 h-3.5" />
                    {trip.struckOut ? 'Unstrike' : 'Strike off'}
                  </button>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-600">
            <span>Total Trips Saved: {trips.length}</span>
            <span>Completed: {completedTrips.length}</span>
          </div>
        </section>
      </div>
    </main>
  );
}
