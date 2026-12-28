import type { ExpenseRow, OriginLocation, PlaceItem, TravelLeg } from '../types';
import { haversineKm } from './geoService';

/**
 * Smart spatial ordering:
 * Finds the two farthest places (the ends of the line), starts at one end,
 * and greedily visits the closest unvisited cluster next — avoiding zigzagging.
 */
export function optimizePlaceOrder(places: PlaceItem[]): PlaceItem[] {
  if (places.length <= 2) return [...places];

  // Find one extreme end of the line (point in the farthest pair)
  let startIdx = 0;
  let maxDist = -1;
  for (let i = 0; i < places.length; i++) {
    for (let j = i + 1; j < places.length; j++) {
      const d = haversineKm(places[i], places[j]);
      if (d > maxDist) {
        maxDist = d;
        // Prefer the westernmost/northernmost point of the extreme pair for natural reading
        startIdx = places[i].lng <= places[j].lng ? i : j;
      }
    }
  }

  const remaining = [...places];
  const ordered: PlaceItem[] = [];
  let current = remaining.splice(startIdx, 1)[0];
  ordered.push(current);

  while (remaining.length > 0) {
    let nearestIdx = 0;
    let nearestDist = Infinity;
    for (let i = 0; i < remaining.length; i++) {
      const d = haversineKm(current, remaining[i]);
      if (d < nearestDist) {
        nearestDist = d;
        nearestIdx = i;
      }
    }
    current = remaining.splice(nearestIdx, 1)[0];
    ordered.push(current);
  }

  return ordered;
}

export function estimateTravelHours(distanceKm: number): number {
  if (distanceKm < 2) return 0.25;
  if (distanceKm < 15) return Math.round((distanceKm / 24) * 10) / 10;
  if (distanceKm < 180) return Math.round((distanceKm / 65) * 10) / 10;
  if (distanceKm < 700) return Math.round((distanceKm / 180 + 0.8) * 10) / 10;
  return Math.round((distanceKm / 760 + 2.5) * 10) / 10;
}

/**
 * Generates chronological schedule timestamps and connecting travel legs
 * from the user's residing origin through all ordered trip places.
 */
export function buildScheduleAndLegs(
  origin: OriginLocation | null,
  places: PlaceItem[],
  startDate: string,
  days: number,
  existingLegs: TravelLeg[] = []
): { scheduledPlaces: PlaceItem[]; legs: TravelLeg[] } {
  const existingMap = new Map<string, TravelLeg>();
  for (const leg of existingLegs) {
    existingMap.set(`${leg.fromId}__${leg.toId}`, leg);
  }

  const start = new Date(`${startDate || todayIso()}T09:00:00`);
  if (Number.isNaN(start.getTime())) {
    start.setTime(Date.now());
  }

  const safeDays = Math.max(1, days || 1);
  const totalWindowHours = Math.max(6, safeDays * 10);
  const perStopHours = Math.max(
    1.5,
    Math.min(4.5, Math.round((totalWindowHours / Math.max(1, places.length)) * 10) / 10)
  );

  const legs: TravelLeg[] = [];
  const scheduledPlaces: PlaceItem[] = [];

  let cursor = new Date(start.getTime());

  // Move to 9am-8pm sightseeing hours
  const normalizeDaytime = (d: Date): Date => {
    const out = new Date(d.getTime());
    if (out.getHours() >= 19) {
      out.setDate(out.getDate() + 1);
      out.setHours(9, 0, 0, 0);
    } else if (out.getHours() < 8) {
      out.setHours(9, 0, 0, 0);
    }
    return out;
  };

  places.forEach((place, idx) => {
    const fromPoint =
      idx === 0
        ? origin
          ? { id: 'origin', name: origin.name, lat: origin.lat, lng: origin.lng }
          : null
        : {
            id: places[idx - 1].id,
            name: places[idx - 1].name,
            lat: places[idx - 1].lat,
            lng: places[idx - 1].lng,
          };

    if (fromPoint) {
      const dist = Math.round(haversineKm(fromPoint, place) * 10) / 10;
      const travelHrs = estimateTravelHours(dist);
      const prev = existingMap.get(`${fromPoint.id}__${place.id}`);
      legs.push({
        id: prev?.id || `leg-${fromPoint.id}-${place.id}`,
        fromId: fromPoint.id,
        toId: place.id,
        fromName: fromPoint.name,
        toName: place.name,
        distanceKm: dist,
        estimatedHours: travelHrs,
        mode: prev?.mode,
        notes: prev?.notes || '',
        cost: prev?.cost ?? suggestLegCost(dist),
        booked: prev?.booked ?? false,
      });

      cursor = new Date(cursor.getTime() + travelHrs * 3600 * 1000);
    }

    cursor = normalizeDaytime(cursor);
    const stay = place.stayHours || perStopHours;
    const end = new Date(cursor.getTime() + stay * 3600 * 1000);

    scheduledPlaces.push({
      ...place,
      stayHours: stay,
      scheduledStart: cursor.toISOString(),
      scheduledEnd: end.toISOString(),
    });

    cursor = new Date(end.getTime() + 0.5 * 3600 * 1000);
  });

  return { scheduledPlaces, legs };
}

function suggestLegCost(distanceKm: number): number {
  if (distanceKm < 2) return 0;
  if (distanceKm < 15) return 12;
  if (distanceKm < 150) return 45;
  if (distanceKm < 600) return 140;
  return 380;
}

export function buildDefaultExpenses(
  legs: TravelLeg[],
  places: PlaceItem[],
  days: number,
  att: string,
  existingExpenses: ExpenseRow[] = []
): ExpenseRow[] {
  const rows: ExpenseRow[] = [];
  const usedIds = new Set<string>();

  // 1. Travel legs (sync mode & label)
  for (const leg of legs) {
    const existing = existingExpenses.find((e) => e.legId === leg.id);
    const id = existing?.id || `exp-leg-${leg.id}`;
    usedIds.add(id);
    rows.push({
      id,
      category: 'Travel',
      item: `${leg.mode || 'Transit'}: ${leg.fromName} → ${leg.toName}`,
      detail: `${leg.distanceKm} km · approx. ${leg.estimatedHours}h${leg.notes ? ` · ${leg.notes}` : ''}`,
      quantity: 1,
      unitCost: existing?.unitCost ?? leg.cost ?? suggestLegCost(leg.distanceKm),
      legId: leg.id,
    });
  }

  // 2. Hotel stay
  const nights = Math.max(1, days - 1);
  const existingStay = existingExpenses.find((e) => e.id === 'exp-hotel-main');
  if (existingStay) usedIds.add(existingStay.id);
  rows.push({
    id: 'exp-hotel-main',
    category: 'Stay',
    item: `Hotel / Stay near ${att || 'Destination'}`,
    detail: `${nights} night${nights > 1 ? 's' : ''} comfortable accommodation`,
    quantity: existingStay?.quantity ?? nights,
    unitCost: existingStay?.unitCost ?? 110,
  });

  // 3. Monument & attraction tickets
  for (const place of places) {
    const existing = existingExpenses.find((e) => e.placeId === place.id);
    const id = existing?.id || `exp-place-${place.id}`;
    usedIds.add(id);
    const est = existing?.unitCost ?? place.ticketEstimate ?? 15;
    rows.push({
      id,
      category: 'Tickets',
      item: `${place.name} Entry / Pass`,
      detail: place.category || 'Attraction ticket',
      quantity: existing?.quantity ?? 1,
      unitCost: est,
      placeId: place.id,
    });
  }

  // 4. Daily food estimate if none exists
  const existingFood = existingExpenses.find((e) => e.id === 'exp-food-daily');
  if (existingFood) usedIds.add(existingFood.id);
  rows.push({
    id: 'exp-food-daily',
    category: 'Food',
    item: 'Daily Meals & Cafés',
    detail: `${Math.max(1, days)} day${days > 1 ? 's' : ''} estimated dining`,
    quantity: existingFood?.quantity ?? Math.max(1, days),
    unitCost: existingFood?.unitCost ?? 45,
  });

  // 5. Preserve user-added custom rows
  for (const e of existingExpenses) {
    if (!usedIds.has(e.id) && !e.legId && !e.placeId && e.id !== 'exp-hotel-main' && e.id !== 'exp-food-daily') {
      rows.push(e);
    }
  }

  return rows;
}

export function todayIso(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function addDaysIso(isoDate: string, daysToAdd: number): string {
  const d = new Date(`${isoDate}T00:00:00`);
  d.setDate(d.getDate() + daysToAdd);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function diffDaysInclusive(startIso: string, endIso: string): number {
  const s = new Date(`${startIso}T00:00:00`).getTime();
  const e = new Date(`${endIso}T00:00:00`).getTime();
  if (Number.isNaN(s) || Number.isNaN(e) || e < s) return 1;
  return Math.round((e - s) / 86400000) + 1;
}

export function formatShortDate(iso?: string): string {
  if (!iso) return '—';
  const d = new Date(iso.length === 10 ? `${iso}T00:00:00` : iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

export function formatTime(iso?: string): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
}

export function formatCurrency(amount: number, currency = 'USD'): string {
  try {
    return new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(amount || 0);
  } catch {
    return `${currency} ${Math.round(amount || 0)}`;
  }
}
