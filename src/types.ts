export type Gender = 'female' | 'male' | 'third';

export interface UserProfile {
  name: string;
  age: number;
  gender: Gender;
  email: string;
  avatarUrl: string; // data URL or preset SVG id
  createdAt: string;
  updatedAt: string;
}

export interface PlaceItem {
  id: string;
  name: string;
  displayName?: string;
  lat: number;
  lng: number;
  country?: string;
  countryCode?: string;
  category?: string;
  description?: string;
  suggested?: boolean;
  booked: boolean;
  stayHours: number;
  scheduledStart?: string; // ISO datetime string
  scheduledEnd?: string; // ISO datetime string
  ticketEstimate?: number;
}

export type TransportMode =
  | 'Flight'
  | 'Train'
  | 'Bus'
  | 'Car / Cab'
  | 'Metro / Subway'
  | 'Ferry / Boat'
  | 'Walk'
  | 'Other';

export interface TravelLeg {
  id: string;
  fromId: string; // 'origin' or PlaceItem.id
  toId: string; // PlaceItem.id
  fromName: string;
  toName: string;
  distanceKm: number;
  estimatedHours: number;
  mode?: TransportMode;
  notes?: string;
  cost?: number;
  booked?: boolean;
}

export type ExpenseCategory = 'Travel' | 'Stay' | 'Tickets' | 'Food' | 'Shopping' | 'Other';

export interface ExpenseRow {
  id: string;
  category: ExpenseCategory;
  item: string;
  detail: string;
  quantity: number;
  unitCost: number;
  legId?: string;
  placeId?: string;
}

export interface OriginLocation {
  name: string;
  lat: number;
  lng: number;
  country?: string;
}

export interface Trip {
  id: string;
  title: string;
  att: string; // Main location input ('ATT')
  attCoords: { lat: number; lng: number };
  country: string;
  countryCode: string;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  days: number;
  bagColor: string;
  bagAccent: string;
  places: PlaceItem[];
  origin: OriginLocation | null;
  legs: TravelLeg[];
  expenses: ExpenseRow[];
  currency: string;
  completed: boolean;
  struckOut: boolean;
  createdAt: string;
  updatedAt: string;
}

export type PlannerStep =
  | 'intro-planes'
  | 'att'
  | 'places'
  | 'pin-map'
  | 'dates'
  | 'suggestions'
  | 'route-map'
  | 'origin'
  | 'timeline'
  | 'expenses'
  | 'celebration';

export type AppScreen = 'intro' | 'auth' | 'home' | 'account' | 'saved-trips' | 'planner';

export interface CountryTheme {
  key: string;
  countryName: string;
  headline: string;
  subtitle: string;
  bgGradient: string;
  accentColor: string;
  accentSoft: string;
  cardBorder: string;
  motifs: string[]; // labels for motifs
  swatch: string[];
  landmarks: string[];
}

export interface UserVaultData {
  profile: UserProfile;
  trips: Trip[];
}
