import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Check,
  Compass,
  MapPin,
  Plus,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react';
import type {
  ExpenseRow,
  OriginLocation,
  PlaceItem,
  PlannerStep,
  TransportMode,
  Trip,
  UserProfile,
} from '../types';
import { BAG_PALETTES } from '../utils/cryptoStorage';
import { resolveCountryTheme } from '../utils/countryThemes';
import { fetchNearbySuggestions, geocodeOne, searchLocations, type GeoSearchResult } from '../utils/geoService';
import {
  addDaysIso,
  buildDefaultExpenses,
  buildScheduleAndLegs,
  optimizePlaceOrder,
  todayIso,
} from '../utils/routeOptimizer';
import { GenderedPlaneSvg, WatercolorThemeBackdrop } from './Artwork';
import { CelebrationScreen } from './CelebrationScreen';
import { ChronologicalDiagram } from './ChronologicalDiagram';
import { ExpenseManagerTable } from './ExpenseManagerTable';
import { LeafletMapView } from './LeafletMapView';
import { RedPinkCalendarPicker } from './RedPinkCalendarPicker';
import { SuggestionCardStack } from './SuggestionCardStack';

interface PlanTripWizardProps {
  profile: UserProfile;
  existingTripCount: number;
  editingTrip?: Trip | null;
  initialStep?: PlannerStep;
  onSaveFinalTrip: (trip: Trip) => Promise<void>;
  onCancel: () => void;
}

const STEP_LABELS: Array<{ id: PlannerStep; label: string }> = [
  { id: 'att', label: 'ATT' },
  { id: 'places', label: 'Places' },
  { id: 'pin-map', label: 'Pins' },
  { id: 'dates', label: 'Dates' },
  { id: 'suggestions', label: 'Guide' },
  { id: 'route-map', label: 'Route' },
  { id: 'origin', label: 'Start' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'expenses', label: 'Budget' },
];

export function PlanTripWizard({
  profile,
  existingTripCount,
  editingTrip,
  initialStep,
  onSaveFinalTrip,
  onCancel,
}: PlanTripWizardProps) {
  const [step, setStep] = useState<PlannerStep>(
    initialStep || (editingTrip ? 'places' : 'intro-planes')
  );

  // Core trip state
  const bagPalette = useMemo(
    () =>
      editingTrip
        ? { color: editingTrip.bagColor, accent: editingTrip.bagAccent }
        : BAG_PALETTES[existingTripCount % BAG_PALETTES.length],
    [editingTrip, existingTripCount]
  );

  const [tripId] = useState(editingTrip?.id || `trip-${Date.now()}`);
  const [attInput, setAttInput] = useState(editingTrip?.att || '');
  const [attCoords, setAttCoords] = useState<{ lat: number; lng: number }>(
    editingTrip?.attCoords || { lat: 51.5074, lng: -0.1278 }
  );
  const [country, setCountry] = useState(editingTrip?.country || '');
  const [countryCode, setCountryCode] = useState(editingTrip?.countryCode || '');
  const [attSuggestions, setAttSuggestions] = useState<GeoSearchResult[]>([]);
  const [resolvingAtt, setResolvingAtt] = useState(false);

  // Step 2: Places list
  const [places, setPlaces] = useState<PlaceItem[]>(editingTrip?.places || []);
  const [placeDrafts, setPlaceDrafts] = useState<string[]>(
    editingTrip?.places.length ? editingTrip.places.map((p) => p.name) : ['', '', '']
  );
  const [draftSuggestions, setDraftSuggestions] = useState<Record<number, GeoSearchResult[]>>({});
  const [resolvingPlaces, setResolvingPlaces] = useState(false);

  // Gendered plane animation flag on pin-map
  const [showGenderPlane, setShowGenderPlane] = useState(true);

  // Dates
  const [startDate, setStartDate] = useState(editingTrip?.startDate || addDaysIso(todayIso(), 14));
  const [days, setDays] = useState(editingTrip?.days || 4);
  const [endDate, setEndDate] = useState(
    editingTrip?.endDate || addDaysIso(editingTrip?.startDate || addDaysIso(todayIso(), 14), 3)
  );

  // Smart nearby suggestions
  const [suggestions, setSuggestions] = useState<PlaceItem[]>([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);

  // Route editing & plane animation
  const [editingOrder, setEditingOrder] = useState(false);
  const [routeAnimDone, setRouteAnimDone] = useState(false);

  // Origin / Residing place
  const [originInput, setOriginInput] = useState(editingTrip?.origin?.name || '');
  const [origin, setOrigin] = useState<OriginLocation | null>(editingTrip?.origin || null);
  const [originSuggestions, setOriginSuggestions] = useState<GeoSearchResult[]>([]);
  const [resolvingOrigin, setResolvingOrigin] = useState(false);

  // Legs & Expenses
  const [legs, setLegs] = useState(editingTrip?.legs || []);
  const [expenses, setExpenses] = useState<ExpenseRow[]>(editingTrip?.expenses || []);
  const [currency, setCurrency] = useState(editingTrip?.currency || 'USD');

  // Dynamic watercolor country theme updates in REAL-TIME!
  const activeTheme = useMemo(
    () => resolveCountryTheme(attInput, countryCode, country),
    [attInput, countryCode, country]
  );

  // Paper planes intro auto-transition to ATT prompt
  useEffect(() => {
    if (step !== 'intro-planes') return;
    const t = window.setTimeout(() => setStep('att'), 2800);
    return () => window.clearTimeout(t);
  }, [step]);

  // Live ATT autocomplete
  useEffect(() => {
    if (step !== 'att' || attInput.trim().length < 2) {
      setAttSuggestions([]);
      return;
    }
    const timer = window.setTimeout(async () => {
      const res = await searchLocations(attInput);
      setAttSuggestions(res.slice(0, 5));
      if (res[0]) {
        // Real-time country theme switch preview as user types!
        setCountry(res[0].country || country);
        setCountryCode(res[0].countryCode || countryCode);
      }
    }, 320);
    return () => window.clearTimeout(timer);
  }, [attInput, step]);

  // Trigger gendered flying plane once on entering pin-map
  useEffect(() => {
    if (step !== 'pin-map') return;
    setShowGenderPlane(true);
    const t = window.setTimeout(() => setShowGenderPlane(false), 3600);
    return () => window.clearTimeout(t);
  }, [step]);

  // Live origin autocomplete
  useEffect(() => {
    if (step !== 'origin' || originInput.trim().length < 2) {
      setOriginSuggestions([]);
      return;
    }
    const timer = window.setTimeout(async () => {
      const res = await searchLocations(originInput);
      setOriginSuggestions(res.slice(0, 4));
    }, 320);
    return () => window.clearTimeout(timer);
  }, [originInput, step]);

  const confirmAtt = async (picked?: GeoSearchResult) => {
    const query = picked?.name || attInput.trim();
    if (!query) return;
    setResolvingAtt(true);
    const result = picked || (await geocodeOne(query));
    setResolvingAtt(false);

    if (result) {
      setAttInput(result.name);
      setAttCoords({ lat: result.lat, lng: result.lng });
      setCountry(result.country);
      setCountryCode(result.countryCode);
      if (places.length === 0) {
        const seedPlace: PlaceItem = {
          id: `pl-att-${Date.now()}`,
          name: result.name,
          displayName: result.displayName,
          lat: result.lat,
          lng: result.lng,
          country: result.country,
          countryCode: result.countryCode,
          category: result.category || 'Main Destination',
          booked: false,
          stayHours: 3,
          ticketEstimate: 0,
        };
        setPlaces([seedPlace]);
        setPlaceDrafts([result.name, '', '']);
      }
    }
    setStep('places');
  };

  const handleDraftChange = async (idx: number, val: string) => {
    setPlaceDrafts((prev) => prev.map((p, i) => (i === idx ? val : p)));
    if (val.trim().length < 2) {
      setDraftSuggestions((prev) => ({ ...prev, [idx]: [] }));
      return;
    }
    const res = await searchLocations(val, attCoords);
    setDraftSuggestions((prev) => ({ ...prev, [idx]: res.slice(0, 4) }));
  };

  const pickDraftPlace = (idx: number, item: GeoSearchResult) => {
    setPlaceDrafts((prev) => prev.map((p, i) => (i === idx ? item.name : p)));
    setDraftSuggestions((prev) => ({ ...prev, [idx]: [] }));
    const newPlace: PlaceItem = {
      id: `pl-${Date.now()}-${idx}`,
      name: item.name,
      displayName: item.displayName,
      lat: item.lat,
      lng: item.lng,
      country: item.country,
      countryCode: item.countryCode,
      category: item.category || 'Sightseeing',
      booked: false,
      stayHours: 2.5,
      ticketEstimate: 15,
    };
    setPlaces((prev) => {
      const copy = [...prev];
      const existingIdx = copy.findIndex(
        (c) => c.name.toLowerCase() === item.name.toLowerCase()
      );
      if (existingIdx >= 0) return copy;
      if (idx < copy.length) {
        copy[idx] = newPlace;
        return copy;
      }
      return [...copy, newPlace];
    });
  };

  const finishAddingPlaces = async () => {
    setResolvingPlaces(true);
    const resolved: PlaceItem[] = [];
    for (let i = 0; i < placeDrafts.length; i++) {
      const txt = placeDrafts[i].trim();
      if (!txt) continue;
      const already = places.find((p) => p.name.toLowerCase() === txt.toLowerCase());
      if (already) {
        resolved.push(already);
      } else {
        const g = await geocodeOne(txt, attCoords);
        if (g) {
          resolved.push({
            id: `pl-${Date.now()}-${i}`,
            name: g.name,
            displayName: g.displayName,
            lat: g.lat,
            lng: g.lng,
            country: g.country,
            countryCode: g.countryCode,
            category: g.category || 'Landmark',
            booked: false,
            stayHours: 2.5,
            ticketEstimate: 15,
          });
        } else {
          // Slight offset around ATT so every entered place still appears cleanly on map
          resolved.push({
            id: `pl-${Date.now()}-${i}`,
            name: txt,
            lat: attCoords.lat + (Math.random() - 0.5) * 0.04,
            lng: attCoords.lng + (Math.random() - 0.5) * 0.05,
            country,
            category: 'Planned Stop',
            booked: false,
            stayHours: 2,
            ticketEstimate: 12,
          });
        }
      }
    }
    if (resolved.length === 0) {
      resolved.push({
        id: `pl-att-${Date.now()}`,
        name: attInput || 'Main Destination',
        lat: attCoords.lat,
        lng: attCoords.lng,
        country,
        booked: false,
        stayHours: 3,
        ticketEstimate: 0,
      });
    }
    setPlaces(resolved);
    setResolvingPlaces(false);
    setStep('pin-map');
  };

  const runOptimizationAndSuggest = async () => {
    // Background spatial optimization: end-of-line start + nearby clustering!
    const optimized = optimizePlaceOrder(places);
    setPlaces(optimized);
    setStep('suggestions');
    setLoadingSuggestions(true);
    const nearby = await fetchNearbySuggestions(attCoords, optimized, country);
    setSuggestions(nearby);
    setLoadingSuggestions(false);
  };

  const addSuggestedPlace = (sug: PlaceItem) => {
    setPlaces((prev) => {
      if (prev.some((p) => p.name.toLowerCase() === sug.name.toLowerCase())) return prev;
      return optimizePlaceOrder([...prev, sug]);
    });
  };

  const movePlace = (idx: number, delta: -1 | 1) => {
    const target = idx + delta;
    if (target < 0 || target >= places.length) return;
    const next = [...places];
    const [item] = next.splice(idx, 1);
    next.splice(target, 0, item);
    setPlaces(next);
  };

  const confirmOrigin = async (picked?: GeoSearchResult) => {
    const txt = picked?.name || originInput.trim();
    if (!txt) return;
    setResolvingOrigin(true);
    const res = picked || (await geocodeOne(txt));
    setResolvingOrigin(false);
    const resolvedOrigin: OriginLocation = res
      ? { name: res.name, lat: res.lat, lng: res.lng, country: res.country }
      : { name: txt, lat: attCoords.lat + 2, lng: attCoords.lng - 2 };
    setOrigin(resolvedOrigin);
    setOriginInput(resolvedOrigin.name);

    const { scheduledPlaces, legs: builtLegs } = buildScheduleAndLegs(
      resolvedOrigin,
      places,
      startDate,
      days,
      legs
    );
    setPlaces(scheduledPlaces);
    setLegs(builtLegs);
    setStep('timeline');
  };

  const handleUpdateLeg = (legId: string, mode: TransportMode, notes: string, cost?: number) => {
    setLegs((prev) =>
      prev.map((l) => (l.id === legId ? { ...l, mode, notes, cost: cost ?? l.cost } : l))
    );
  };

  const openExpensesStep = () => {
    const built = buildDefaultExpenses(legs, places, days, attInput, expenses);
    setExpenses(built);
    setStep('expenses');
  };

  const handleFinalSave = async () => {
    const now = new Date().toISOString();
    const trip: Trip = {
      id: tripId,
      title: editingTrip?.title || `${attInput} Trip`,
      att: attInput || 'Dream Destination',
      attCoords,
      country: country || activeTheme.countryName,
      countryCode,
      startDate,
      endDate,
      days,
      bagColor: bagPalette.color,
      bagAccent: bagPalette.accent,
      places,
      origin,
      legs,
      expenses,
      currency,
      completed: editingTrip?.completed || false,
      struckOut: editingTrip?.struckOut || false,
      createdAt: editingTrip?.createdAt || now,
      updatedAt: now,
    };
    await onSaveFinalTrip(trip);
    setStep('celebration');
  };

  // --- OPENING PAPER PLANES WITH SMOKE TRAILS ---
  if (step === 'intro-planes') {
    return (
      <div className="fixed inset-0 z-50 overflow-hidden flex flex-col items-center justify-center bg-gradient-to-br from-sky-200 via-cyan-100 to-rose-100">
        {/* Smoke trails SVG */}
        <svg viewBox="0 0 1200 700" className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
          <path
            d="M-60 540 Q 260 400 580 300 T 1260 80"
            stroke="#ffffff"
            strokeWidth="12"
            strokeLinecap="round"
            fill="none"
            strokeDasharray="600"
            style={{ animation: 'smokeTrail 2.4s ease-out forwards' }}
          />
          <path
            d="M-80 620 Q 320 510 660 390 T 1280 220"
            stroke="#f0f9ff"
            strokeWidth="9"
            strokeLinecap="round"
            fill="none"
            strokeDasharray="600"
            style={{ animation: 'smokeTrail 2.5s ease-out 0.25s forwards' }}
          />
          <path
            d="M-60 220 Q 340 280 720 340 T 1260 460"
            stroke="#ffffff"
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
            strokeDasharray="600"
            style={{ animation: 'smokeTrail 2.3s ease-out 0.35s forwards' }}
          />
        </svg>

        {/* Flying paper planes */}
        <svg width="96" height="60" viewBox="0 0 96 60" className="absolute left-0 top-1/3" style={{ animation: 'paperPlaneFly1 2.4s ease-in-out forwards' }} aria-hidden="true">
          <path d="M92 6L4 28l30 8 8 18 12-12 24 12L92 6z" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M34 36L92 6 42 54l-8-18z" fill="#bae6fd" />
        </svg>
        <svg width="84" height="54" viewBox="0 0 96 60" className="absolute left-0 top-1/2" style={{ animation: 'paperPlaneFly2 2.5s ease-in-out 0.25s forwards' }} aria-hidden="true">
          <path d="M92 6L4 28l30 8 8 18 12-12 24 12L92 6z" fill="#fff1f2" stroke="#e11d48" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M34 36L92 6 42 54l-8-18z" fill="#fecdd3" />
        </svg>
        <svg width="72" height="46" viewBox="0 0 96 60" className="absolute left-0 top-1/4" style={{ animation: 'paperPlaneFly3 2.3s ease-in-out 0.35s forwards' }} aria-hidden="true">
          <path d="M92 6L4 28l30 8 8 18 12-12 24 12L92 6z" fill="#fef9c3" stroke="#d97706" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>

        <div className="relative z-10 text-center px-6 anim-fade-up">
          <h1 className="text-3xl sm:text-5xl font-extrabold text-sky-950 drop-shadow-sm">
            Unfolding your travel map…
          </h1>
          <button
            type="button"
            onClick={() => setStep('att')}
            className="mt-6 px-5 py-2 rounded-full bg-white/85 text-sky-900 text-xs font-extrabold shadow-md cursor-pointer"
          >
            Continue →
          </button>
        </div>
      </div>
    );
  }

  // --- FINAL CELEBRATION SCREEN ---
  if (step === 'celebration') {
    return (
      <CelebrationScreen
        tripName={attInput || 'Your Epic Trip'}
        bagColor={bagPalette.color}
        bagAccent={bagPalette.accent}
        onDone={onCancel}
      />
    );
  }

  // --- FULL-SCREEN PIN MAP WITH GENDERED PLANE FLY-BY ---
  if (step === 'pin-map') {
    return (
      <div className="fixed inset-0 z-40 flex flex-col bg-sky-100">
        <div className="relative flex-1">
          <LeafletMapView center={attCoords} places={places} redPins className="w-full h-full rounded-none border-none" />

          {/* Gendered airplane fly-by once across the map */}
          {showGenderPlane && (
            <div
              className="fixed left-0 top-1/3 z-30 pointer-events-none"
              style={{ animation: 'planeAcrossMap 3.4s cubic-bezier(0.22, 1, 0.36, 1) forwards' }}
            >
              <GenderedPlaneSvg gender={profile.gender} />
            </div>
          )}

          {/* Top overlay bar */}
          <div className="fixed top-4 left-4 right-4 z-30 flex flex-wrap items-center justify-between gap-3 pointer-events-none">
            <div className="pointer-events-auto inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white/92 backdrop-blur-md shadow-xl border border-white">
              <span className="w-3 h-3 rounded-full bg-rose-600 animate-pulse" />
              <span className="text-sm font-extrabold text-sky-950">
                {places.length} {places.length === 1 ? 'Place' : 'Places'} Pinned in Red
              </span>
            </div>
            <div className="pointer-events-auto flex items-center gap-2">
              <button
                type="button"
                onClick={() => setStep('places')}
                className="px-4 py-2.5 rounded-full bg-white/92 hover:bg-white text-sky-900 font-bold text-xs shadow-xl cursor-pointer"
              >
                ← Edit Places
              </button>
              <button
                type="button"
                onClick={() => setStep('dates')}
                className="px-6 py-2.5 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 hover:brightness-105 text-white font-extrabold text-sm shadow-xl cursor-pointer"
              >
                Choose Trip Dates →
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen flex flex-col">
      <WatercolorThemeBackdrop theme={activeTheme} />

      {/* Header + Progress Stepper */}
      <header className="sticky top-0 z-30 bg-white/70 backdrop-blur-xl border-b border-white/80 px-4 sm:px-6 py-3">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onCancel}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white hover:bg-sky-50 text-sky-900 text-xs font-extrabold shadow-sm border border-sky-100 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Exit Planner
            </button>
            <div className="hidden sm:flex items-center gap-2">
              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: activeTheme.accentColor }}
              />
              <span className="text-xs font-extrabold text-slate-800">{activeTheme.countryName} Theme</span>
            </div>
          </div>

          <ol className="flex items-center gap-1.5 overflow-x-auto max-w-full py-0.5" aria-label="Trip planning steps">
            {STEP_LABELS.map((s) => {
              const currentIdx = STEP_LABELS.findIndex((x) => x.id === step);
              const idx = STEP_LABELS.findIndex((x) => x.id === s.id);
              const done = idx < currentIdx;
              const active = s.id === step;
              return (
                <li key={s.id}>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wide whitespace-nowrap transition ${
                      active
                        ? 'text-white shadow-sm'
                        : done
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-white/70 text-slate-400'
                    }`}
                    style={active ? { backgroundColor: activeTheme.accentColor } : undefined}
                  >
                    {done ? '✓ ' : ''}
                    {s.label}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-4 sm:px-6 py-6 flex flex-col">
        {/* STEP 1: ATT (Main Location Prompt) */}
        {step === 'att' && (
          <div className="flex-1 flex flex-col items-center justify-center max-w-2xl mx-auto w-full py-8 anim-fade-up">
            <div className="glass-bubble w-full rounded-[2.5rem] p-7 sm:p-10 text-center">
              <div
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider mb-4 border"
                style={{
                  backgroundColor: activeTheme.accentSoft,
                  color: activeTheme.accentColor,
                  borderColor: activeTheme.cardBorder,
                }}
              >
                <Compass className="w-4 h-4" />
                {activeTheme.headline}
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold text-sky-950 leading-tight">
                Where is your main dream location? <span className="text-rose-500">('ATT')</span>
              </h1>
              <p className="text-sm text-slate-600 mt-2">{activeTheme.subtitle}</p>

              {/* Motifs pills changing live */}
              <div className="flex flex-wrap justify-center gap-2 mt-4">
                {activeTheme.motifs.map((m) => (
                  <span
                    key={m}
                    className="px-3 py-1 rounded-full bg-white/85 text-xs font-bold shadow-xs border border-white"
                    style={{ color: activeTheme.accentColor }}
                  >
                    ✦ {m}
                  </span>
                ))}
              </div>

              <div className="relative mt-6 text-left">
                <label htmlFor="att-input" className="visually-hidden">
                  Main destination (ATT)
                </label>
                <div className="flex items-center gap-2 bg-white rounded-2xl p-2 shadow-lg border-2" style={{ borderColor: activeTheme.cardBorder }}>
                  <Search className="w-5 h-5 text-slate-400 ml-2 shrink-0" />
                  <input
                    id="att-input"
                    type="text"
                    value={attInput}
                    onChange={(e) => setAttInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && confirmAtt()}
                    placeholder="Try London Bridge, Taj Mahal, New York, Paris, Tokyo…"
                    className="flex-1 py-2 text-base font-bold text-slate-900 placeholder:text-slate-400 outline-none bg-transparent"
                  />
                  <button
                    type="button"
                    disabled={resolvingAtt || !attInput.trim()}
                    onClick={() => confirmAtt()}
                    className="px-5 py-2.5 rounded-xl text-white font-extrabold text-sm shadow-md transition cursor-pointer disabled:opacity-50"
                    style={{ backgroundColor: activeTheme.accentColor }}
                  >
                    {resolvingAtt ? 'Finding…' : 'Next →'}
                  </button>
                </div>

                {attSuggestions.length > 0 && (
                  <ul className="mt-2 rounded-2xl bg-white/95 shadow-xl border border-white overflow-hidden divide-y divide-slate-100">
                    {attSuggestions.map((s, i) => (
                      <li key={`${s.name}-${i}`}>
                        <button
                          type="button"
                          onClick={() => confirmAtt(s)}
                          className="w-full px-4 py-3 text-left hover:bg-sky-50 flex items-center gap-2.5 cursor-pointer"
                        >
                          <MapPin className="w-4 h-4 text-rose-500 shrink-0" />
                          <div className="min-w-0">
                            <div className="text-sm font-extrabold text-slate-900 truncate">{s.name}</div>
                            <div className="text-[11px] text-slate-500 truncate">{s.displayName}</div>
                          </div>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Quick destination theme showcase chips */}
              <div className="mt-6 flex flex-wrap justify-center gap-2">
                {['Taj Mahal', 'London Bridge', 'New York City', 'Eiffel Tower', 'Mount Fuji', 'Great Pyramid of Giza'].map(
                  (preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setAttInput(preset)}
                      className="px-3 py-1.5 rounded-full bg-white/75 hover:bg-white text-slate-700 text-xs font-bold border border-white shadow-xs transition cursor-pointer"
                    >
                      {preset}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: SPLIT SCREEN — Upper Half Forms, Lower Half Live Map */}
        {step === 'places' && (
          <div className="flex-1 flex flex-col gap-4 max-w-6xl mx-auto w-full h-[calc(100vh-110px)] min-h-[600px]">
            {/* Upper Half: Multiple Place Inputs */}
            <section className="flex-1 min-h-[260px] max-h-[48%] overflow-y-auto rounded-3xl bg-white/86 backdrop-blur-md p-5 border-2 border-white shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div>
                  <h2 className="text-lg sm:text-xl font-extrabold text-sky-950">
                    Places to visit around {attInput}
                  </h2>
                  <p className="text-xs text-slate-600">
                    Add as many places as you want in any order — the map below zooms automatically!
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPlaceDrafts((p) => [...p, ''])}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-800 text-xs font-extrabold border border-sky-200 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Row
                  </button>
                  <button
                    type="button"
                    disabled={resolvingPlaces}
                    onClick={finishAddingPlaces}
                    className="px-4 py-1.5 rounded-xl text-white text-xs font-extrabold shadow-md cursor-pointer disabled:opacity-60"
                    style={{ backgroundColor: activeTheme.accentColor }}
                  >
                    {resolvingPlaces ? 'Pinning…' : 'Done Adding →'}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {placeDrafts.map((val, idx) => (
                  <div key={idx} className="relative">
                    <div className="flex items-center gap-2">
                      <span className="w-7 h-7 rounded-full bg-rose-500 text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <input
                        type="text"
                        value={val}
                        onChange={(e) => handleDraftChange(idx, e.target.value)}
                        placeholder={`Place #${idx + 1} (e.g., Tower Bridge, Museum…)`}
                        aria-label={`Place number ${idx + 1}`}
                        className="flex-1 px-3.5 py-2 rounded-xl bg-slate-50 focus:bg-white border border-slate-200 text-sm font-semibold"
                      />
                      {placeDrafts.length > 1 && (
                        <button
                          type="button"
                          onClick={() => {
                            const removed = placeDrafts[idx];
                            setPlaceDrafts((prev) => prev.filter((_, i) => i !== idx));
                            setPlaces((prev) =>
                              prev.filter((p) => p.name.toLowerCase() !== removed.trim().toLowerCase())
                            );
                          }}
                          aria-label={`Remove place ${idx + 1}`}
                          className="w-8 h-8 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 flex items-center justify-center cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                    {(draftSuggestions[idx] || []).length > 0 && (
                      <ul className="absolute left-9 right-0 z-30 mt-1 rounded-xl bg-white shadow-xl border border-slate-100 overflow-hidden divide-y divide-slate-100">
                        {(draftSuggestions[idx] || []).map((s, sIdx) => (
                          <li key={sIdx}>
                            <button
                              type="button"
                              onClick={() => pickDraftPlace(idx, s)}
                              className="w-full px-3 py-2 text-left text-xs hover:bg-sky-50 flex items-center gap-2 cursor-pointer"
                            >
                              <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                              <span className="font-bold truncate">{s.name}</span>
                              <span className="text-slate-400 truncate ml-auto">{s.country}</span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Lower Half: Live Interactive Map of ATT & Surroundings */}
            <section className="flex-1 min-h-[260px] rounded-3xl overflow-hidden shadow-xl">
              <LeafletMapView center={attCoords} places={places} redPins className="w-full h-full" />
            </section>
          </div>
        )}

        {/* STEP 4: DATES & RED-AND-PINK DROPDOWN CALENDAR */}
        {step === 'dates' && (
          <div className="flex-1 max-w-xl mx-auto w-full py-4 anim-fade-up">
            <div className="glass-bubble rounded-[2.25rem] p-6 sm:p-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-sky-950 text-center">
                Pick Your Trip Duration & Dates
              </h2>
              <p className="text-sm text-slate-600 text-center mt-1 mb-6">
                Next, we’ll study the map to order your route efficiently and suggest nearby gems!
              </p>

              <RedPinkCalendarPicker
                startDate={startDate}
                endDate={endDate}
                days={days}
                onChange={(s, e, d) => {
                  setStartDate(s);
                  setEndDate(e);
                  setDays(d);
                }}
              />

              <button
                type="button"
                onClick={runOptimizationAndSuggest}
                className="w-full mt-6 py-3.5 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-purple-600 hover:brightness-105 text-white font-extrabold text-base shadow-xl transition cursor-pointer inline-flex items-center justify-center gap-2"
              >
                <Sparkles className="w-5 h-5" />
                Optimize Route & Suggest Nearby Places →
              </button>
            </div>
          </div>
        )}

        {/* STEP 5: SWIPEABLE SUGGESTIONS CARD STACK */}
        {step === 'suggestions' && (
          <div className="flex-1 flex flex-col items-center justify-center max-w-3xl mx-auto w-full anim-fade-up">
            <div className="text-center mb-2">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-sky-950">
                Smart Guide Suggestions
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Popular spots near your {places.length} pinned places that you might love!
              </p>
            </div>
            <SuggestionCardStack
              suggestions={suggestions}
              loading={loadingSuggestions}
              onAddPlace={addSuggestedPlace}
              onFinish={() => {
                setRouteAnimDone(false);
                setStep('route-map');
              }}
            />
          </div>
        )}

        {/* STEP 6: FINALIZED ROUTE MAP + FLYING AIRPLANE + EDIT ORDER */}
        {step === 'route-map' && (
          <div className="flex-1 max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-3 gap-5 anim-fade-up">
            <div className="lg:col-span-2 h-[440px] lg:h-[560px]">
              <LeafletMapView
                center={attCoords}
                places={places}
                redPins
                showRouteLine
                animatePlaneAlongRoute={!editingOrder}
                onAnimationComplete={() => setRouteAnimDone(true)}
                className="w-full h-full"
              />
            </div>

            <div className="glass-bubble rounded-3xl p-5 flex flex-col max-h-[560px]">
              <div className="flex items-center justify-between gap-2 mb-3">
                <div>
                  <h2 className="text-lg font-extrabold text-sky-950">Finalized Route Order</h2>
                  <p className="text-[11px] text-slate-600">
                    Ordered end-to-end by nearest nearby stops
                  </p>
                </div>
                {routeAnimDone && (
                  <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-extrabold">
                    <Check className="w-3 h-3 inline" /> Previewed
                  </span>
                )}
              </div>

              <ol className="flex-1 overflow-y-auto space-y-2 pr-1">
                {places.map((p, i) => (
                  <li
                    key={p.id}
                    className="rounded-2xl bg-white/90 border border-white shadow-xs px-3 py-2.5 flex items-center gap-2.5"
                  >
                    <span className="w-6 h-6 rounded-full bg-rose-500 text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                      {i + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-extrabold text-slate-900 truncate">{p.name}</div>
                      {p.suggested && (
                        <span className="text-[10px] font-bold text-indigo-600">Added from Smart Guide</span>
                      )}
                    </div>
                    {editingOrder && (
                      <div className="flex flex-col gap-0.5">
                        <button
                          type="button"
                          onClick={() => movePlace(i, -1)}
                          disabled={i === 0}
                          aria-label={`Move ${p.name} up`}
                          className="w-6 h-6 rounded bg-sky-100 text-sky-800 flex items-center justify-center disabled:opacity-30 cursor-pointer"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => movePlace(i, 1)}
                          disabled={i === places.length - 1}
                          aria-label={`Move ${p.name} down`}
                          className="w-6 h-6 rounded bg-sky-100 text-sky-800 flex items-center justify-center disabled:opacity-30 cursor-pointer"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </li>
                ))}
              </ol>

              <div className="pt-4 mt-3 border-t border-white/80 space-y-2">
                <button
                  type="button"
                  onClick={() => setEditingOrder((e) => !e)}
                  className="w-full py-2.5 rounded-xl bg-white hover:bg-sky-50 text-sky-900 font-extrabold text-xs border border-sky-200 shadow-xs cursor-pointer"
                >
                  {editingOrder ? 'Done Editing Order' : 'Edit Order of Places'}
                </button>
                <button
                  type="button"
                  onClick={() => setStep('origin')}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-sky-600 to-teal-600 hover:brightness-105 text-white font-extrabold text-sm shadow-lg cursor-pointer"
                >
                  Save Order & Set Starting Point →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STEP 7: STARTING / RESIDING LOCATION */}
        {step === 'origin' && (
          <div className="flex-1 flex flex-col items-center justify-center max-w-xl mx-auto w-full py-8 anim-fade-up">
            <div className="glass-bubble w-full rounded-[2.5rem] p-7 sm:p-10 text-center">
              <span className="text-4xl block mb-3" aria-hidden="true">🏠</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-sky-950">
                Where are you starting from?
              </h2>
              <p className="text-sm text-slate-600 mt-1 mb-6">
                Enter your current city or country so we can calculate your travel time & chronological timeline accurately.
              </p>

              <div className="text-left">
                <label htmlFor="origin-input" className="visually-hidden">
                  Your starting city or country
                </label>
                <div className="flex items-center gap-2 bg-white rounded-2xl p-2 shadow-lg border border-sky-100">
                  <MapPin className="w-5 h-5 text-amber-500 ml-2 shrink-0" />
                  <input
                    id="origin-input"
                    type="text"
                    value={originInput}
                    onChange={(e) => setOriginInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && confirmOrigin()}
                    placeholder="e.g., Mumbai, India or Chicago, USA"
                    className="flex-1 py-2 text-base font-bold text-slate-900 outline-none"
                  />
                  <button
                    type="button"
                    disabled={resolvingOrigin || !originInput.trim()}
                    onClick={() => confirmOrigin()}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white font-extrabold text-sm shadow-md cursor-pointer disabled:opacity-50"
                  >
                    {resolvingOrigin ? 'Saving…' : 'Build Timeline →'}
                  </button>
                </div>

                {originSuggestions.length > 0 && (
                  <ul className="mt-2 rounded-2xl bg-white/95 shadow-xl border border-white overflow-hidden divide-y divide-slate-100">
                    {originSuggestions.map((s, i) => (
                      <li key={i}>
                        <button
                          type="button"
                          onClick={() => confirmOrigin(s)}
                          className="w-full px-4 py-2.5 text-left hover:bg-amber-50 flex items-center gap-2 cursor-pointer"
                        >
                          <MapPin className="w-4 h-4 text-amber-500 shrink-0" />
                          <span className="text-sm font-bold text-slate-900 truncate">{s.displayName}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        )}

        {/* STEP 8: CHRONOLOGICAL INTERACTIVE DIAGRAM */}
        {step === 'timeline' && (
          <div className="flex-1 anim-fade-up">
            <ChronologicalDiagram
              origin={origin}
              places={places}
              legs={legs}
              onUpdateLeg={handleUpdateLeg}
              onContinue={openExpensesStep}
            />
          </div>
        )}

        {/* STEP 9: THEMED EXPENSE MANAGER TABLE */}
        {step === 'expenses' && (
          <div className="flex-1 anim-fade-up">
            <ExpenseManagerTable
              expenses={expenses}
              currency={currency}
              onChangeCurrency={setCurrency}
              onChangeExpenses={setExpenses}
              onSaveTrip={handleFinalSave}
            />
          </div>
        )}
      </main>
    </div>
  );
}
