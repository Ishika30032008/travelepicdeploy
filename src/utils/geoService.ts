import type { PlaceItem } from '../types';

export interface GeoSearchResult {
  name: string;
  displayName: string;
  lat: number;
  lng: number;
  country: string;
  countryCode: string;
  category?: string;
}

interface CuratedPlace {
  name: string;
  lat: number;
  lng: number;
  country: string;
  countryCode: string;
  category: string;
  description: string;
  ticketEstimate: number;
}

// Offline & instant-response curated landmarks dictionary covering popular destinations worldwide
export const CURATED_LANDMARKS: CuratedPlace[] = [
  // United Kingdom / London / Scotland
  { name: 'London Bridge', lat: 51.5079, lng: -0.0877, country: 'United Kingdom', countryCode: 'gb', category: 'Landmark', description: 'Historic Thames crossing connecting the City of London and Southwark.', ticketEstimate: 0 },
  { name: 'Tower Bridge', lat: 51.5055, lng: -0.0754, country: 'United Kingdom', countryCode: 'gb', category: 'Monument', description: 'Iconic Victorian bascule bridge with glass floor walkways.', ticketEstimate: 16 },
  { name: 'Tower of London', lat: 51.5081, lng: -0.0759, country: 'United Kingdom', countryCode: 'gb', category: 'Heritage', description: 'Medieval fortress housing the Crown Jewels and legendary ravens.', ticketEstimate: 35 },
  { name: 'Big Ben & Parliament', lat: 51.5007, lng: -0.1246, country: 'United Kingdom', countryCode: 'gb', category: 'Monument', description: 'World-famous Neo-Gothic clock tower overlooking the Thames.', ticketEstimate: 0 },
  { name: 'London Eye', lat: 51.5033, lng: -0.1195, country: 'United Kingdom', countryCode: 'gb', category: 'Viewpoint', description: 'Giant riverside observation wheel with panoramic city vistas.', ticketEstimate: 38 },
  { name: 'Buckingham Palace', lat: 51.5014, lng: -0.1419, country: 'United Kingdom', countryCode: 'gb', category: 'Palace', description: 'Official London residence of the British monarch.', ticketEstimate: 36 },
  { name: 'British Museum', lat: 51.5194, lng: -0.127, country: 'United Kingdom', countryCode: 'gb', category: 'Museum', description: 'Vast global collection including the Rosetta Stone and Parthenon marbles.', ticketEstimate: 0 },
  { name: 'Warner Bros. Studio Tour (Harry Potter)', lat: 51.6906, lng: -0.4181, country: 'United Kingdom', countryCode: 'gb', category: 'Experience', description: 'Step inside the Great Hall, Diagon Alley & Hogwarts Express.', ticketEstimate: 68 },
  { name: 'Hyde Park', lat: 51.5073, lng: -0.1657, country: 'United Kingdom', countryCode: 'gb', category: 'Park', description: 'Royal park with Serpentine Lake, gardens, and open trails.', ticketEstimate: 0 },
  { name: 'Borough Market', lat: 51.5055, lng: -0.091, country: 'United Kingdom', countryCode: 'gb', category: 'Food', description: 'Bustling historic gourmet food market beneath railway arches.', ticketEstimate: 0 },
  { name: 'Edinburgh Castle', lat: 55.9486, lng: -3.1999, country: 'United Kingdom', countryCode: 'gb', category: 'Castle', description: 'Dramatic hilltop fortress overlooking Scotland’s capital.', ticketEstimate: 24 },
  { name: 'Sky Garden', lat: 51.5113, lng: -0.0836, country: 'United Kingdom', countryCode: 'gb', category: 'Viewpoint', description: 'Lush indoor botanical terrace 35 floors above London.', ticketEstimate: 0 },

  // India
  { name: 'Taj Mahal', lat: 27.1751, lng: 78.0421, country: 'India', countryCode: 'in', category: 'Wonder', description: 'Ivory-white marble mausoleum glowing at sunrise by the Yamuna River.', ticketEstimate: 15 },
  { name: 'Agra Fort', lat: 27.1795, lng: 78.0211, country: 'India', countryCode: 'in', category: 'Heritage', description: 'Grand red sandstone Mughal citadel with views of the Taj Mahal.', ticketEstimate: 8 },
  { name: 'Mehtab Bagh', lat: 27.18, lng: 78.0421, country: 'India', countryCode: 'in', category: 'Garden', description: 'Moonlight charbagh garden offering serene sunset reflections.', ticketEstimate: 4 },
  { name: 'Fatehpur Sikri', lat: 27.0945, lng: 77.6679, country: 'India', countryCode: 'in', category: 'Heritage', description: 'Royal deserted Mughal city carved in warm red sandstone.', ticketEstimate: 8 },
  { name: 'Gateway of India', lat: 18.922, lng: 72.8347, country: 'India', countryCode: 'in', category: 'Monument', description: 'Iconic basalt arch overlooking the Arabian Sea in Mumbai.', ticketEstimate: 0 },
  { name: 'Marine Drive', lat: 18.9438, lng: 72.8231, country: 'India', countryCode: 'in', category: 'Promenade', description: 'Curving seaside boulevard sparkling as the Queen’s Necklace at dusk.', ticketEstimate: 0 },
  { name: 'India Gate', lat: 28.6129, lng: 77.2295, country: 'India', countryCode: 'in', category: 'Monument', description: 'Majestic sandstone war memorial anchoring New Delhi’s boulevard.', ticketEstimate: 0 },
  { name: 'Qutub Minar', lat: 28.5245, lng: 77.1855, country: 'India', countryCode: 'in', category: 'Heritage', description: 'Soaring 12th-century fluted brick minaret surrounded by gardens.', ticketEstimate: 7 },
  { name: 'Hawa Mahal', lat: 26.9239, lng: 75.8267, country: 'India', countryCode: 'in', category: 'Palace', description: 'Pink sandstone Palace of Winds with 953 honeycomb lattice windows.', ticketEstimate: 5 },
  { name: 'Amber Fort', lat: 26.9855, lng: 75.8513, country: 'India', countryCode: 'in', category: 'Fort', description: 'Hilltop Rajput palace overlooking Maota Lake in Jaipur.', ticketEstimate: 7 },
  { name: 'Howrah Bridge', lat: 22.5851, lng: 88.3468, country: 'India', countryCode: 'in', category: 'Landmark', description: 'Iconic cantilever bridge spanning the Hooghly River in Kolkata.', ticketEstimate: 0 },
  { name: 'Victoria Memorial', lat: 22.5448, lng: 88.3426, country: 'India', countryCode: 'in', category: 'Museum', description: 'Grand white marble museum framed by emerald gardens in Kolkata.', ticketEstimate: 6 },
  { name: 'Rohtang Pass / Manali Himalayas', lat: 32.3716, lng: 77.2466, country: 'India', countryCode: 'in', category: 'Nature', description: 'Snow-dusted high Himalayan mountain pass with sweeping vistas.', ticketEstimate: 10 },

  // USA
  { name: 'New York City', lat: 40.7128, lng: -74.006, country: 'United States', countryCode: 'us', category: 'City', description: 'Vibrant metropolis of skylines, Broadway lights, and harbor islands.', ticketEstimate: 0 },
  { name: 'Statue of Liberty', lat: 40.6892, lng: -74.0445, country: 'United States', countryCode: 'us', category: 'Monument', description: 'Iconic copper beacon of freedom overlooking New York Harbor.', ticketEstimate: 25 },
  { name: 'Central Park', lat: 40.7829, lng: -73.9654, country: 'United States', countryCode: 'us', category: 'Park', description: '843-acre emerald oasis with bridges, lakes, and tree-lined walks.', ticketEstimate: 0 },
  { name: 'Times Square', lat: 40.758, lng: -73.9855, country: 'United States', countryCode: 'us', category: 'Landmark', description: 'Dazzling heart of Manhattan glowing with theaters and billboards.', ticketEstimate: 0 },
  { name: 'Empire State Building', lat: 40.7484, lng: -73.9857, country: 'United States', countryCode: 'us', category: 'Viewpoint', description: 'Art Deco skyscraper offering unforgettable 360° city views.', ticketEstimate: 44 },
  { name: 'Brooklyn Bridge', lat: 40.7061, lng: -73.9969, country: 'United States', countryCode: 'us', category: 'Landmark', description: 'Classic Gothic-arch suspension bridge framing the skyline.', ticketEstimate: 0 },
  { name: 'The Metropolitan Museum of Art', lat: 40.7794, lng: -73.9632, country: 'United States', countryCode: 'us', category: 'Museum', description: 'One of the world’s finest art collections spanning 5,000 years.', ticketEstimate: 30 },
  { name: 'Washington Monument', lat: 38.8895, lng: -77.0353, country: 'United States', countryCode: 'us', category: 'Monument', description: 'Towering marble obelisk centering the National Mall.', ticketEstimate: 2 },
  { name: 'Lincoln Memorial', lat: 38.8893, lng: -77.0502, country: 'United States', countryCode: 'us', category: 'Monument', description: 'Neoclassical temple mirroring across the Reflecting Pool.', ticketEstimate: 0 },
  { name: 'Golden Gate Bridge', lat: 37.8199, lng: -122.4783, country: 'United States', countryCode: 'us', category: 'Landmark', description: 'International orange suspension bridge spanning the San Francisco Bay.', ticketEstimate: 0 },

  // France
  { name: 'Eiffel Tower', lat: 48.8584, lng: 2.2945, country: 'France', countryCode: 'fr', category: 'Monument', description: 'Wrought-iron lattice marvel sparkling every hour above Paris.', ticketEstimate: 32 },
  { name: 'Louvre Museum', lat: 48.8606, lng: 2.3376, country: 'France', countryCode: 'fr', category: 'Museum', description: 'Historic palace & glass pyramid housing the Mona Lisa.', ticketEstimate: 22 },
  { name: 'Arc de Triomphe', lat: 48.8738, lng: 2.295, country: 'France', countryCode: 'fr', category: 'Monument', description: 'Monumental arch looking down the grand Champs-Élysées.', ticketEstimate: 16 },
  { name: 'Notre-Dame Cathedral', lat: 48.853, lng: 2.3499, country: 'France', countryCode: 'fr', category: 'Heritage', description: 'Gothic masterpiece on Île de la Cité framed by the Seine.', ticketEstimate: 0 },
  { name: 'Montmartre & Sacré-Cœur', lat: 48.8867, lng: 2.3431, country: 'France', countryCode: 'fr', category: 'Viewpoint', description: 'Bohemian hilltop artists’ village crowned by a white basilica.', ticketEstimate: 0 },
  { name: 'Palace of Versailles', lat: 48.8049, lng: 2.1204, country: 'France', countryCode: 'fr', category: 'Palace', description: 'Opulent royal estate with the Hall of Mirrors and sculpted gardens.', ticketEstimate: 25 },

  // Japan
  { name: 'Tokyo Tower', lat: 35.6586, lng: 139.7454, country: 'Japan', countryCode: 'jp', category: 'Viewpoint', description: 'Bright red-and-white lattice tower rising over Tokyo’s skyline.', ticketEstimate: 12 },
  { name: 'Senso-ji Temple', lat: 35.7148, lng: 139.7967, country: 'Japan', countryCode: 'jp', category: 'Temple', description: 'Tokyo’s oldest Buddhist temple entered via Thunder Gate.', ticketEstimate: 0 },
  { name: 'Shibuya Crossing', lat: 35.6595, lng: 139.7005, country: 'Japan', countryCode: 'jp', category: 'Landmark', description: 'World-famous neon scramble intersection bursting with energy.', ticketEstimate: 0 },
  { name: 'Meiji Jingu Shrine', lat: 35.6764, lng: 139.6993, country: 'Japan', countryCode: 'jp', category: 'Shrine', description: 'Tranquil forested Shinto shrine tucked beside Harajuku.', ticketEstimate: 0 },
  { name: 'Ueno Park', lat: 35.7146, lng: 139.7732, country: 'Japan', countryCode: 'jp', category: 'Park', description: 'Cherry-blossom boulevard surrounded by top national museums.', ticketEstimate: 0 },
  { name: 'Mount Fuji', lat: 35.3606, lng: 138.7274, country: 'Japan', countryCode: 'jp', category: 'Nature', description: 'Japan’s iconic symmetrical snow-capped volcanic peak.', ticketEstimate: 0 },
  { name: 'Fushimi Inari Taisha', lat: 34.9671, lng: 135.7727, country: 'Japan', countryCode: 'jp', category: 'Shrine', description: 'Thousands of vermilion torii gates winding through Kyoto hills.', ticketEstimate: 0 },

  // Italy
  { name: 'Colosseum', lat: 41.8902, lng: 12.4922, country: 'Italy', countryCode: 'it', category: 'Heritage', description: 'Grand ancient Roman amphitheater filled with gladiator history.', ticketEstimate: 22 },
  { name: 'Trevi Fountain', lat: 41.9009, lng: 12.4833, country: 'Italy', countryCode: 'it', category: 'Landmark', description: 'Sculptural Baroque fountain — toss a coin to return to Rome.', ticketEstimate: 0 },
  { name: 'Pantheon', lat: 41.8986, lng: 12.4769, country: 'Italy', countryCode: 'it', category: 'Heritage', description: 'Architectural wonder crowned by the world’s largest unreinforced dome.', ticketEstimate: 6 },
  { name: 'Vatican Museums', lat: 41.9065, lng: 12.4536, country: 'Italy', countryCode: 'it', category: 'Museum', description: 'Renaissance galleries culminating in the Sistine Chapel ceiling.', ticketEstimate: 24 },
  { name: 'Grand Canal Venice', lat: 45.4408, lng: 12.3155, country: 'Italy', countryCode: 'it', category: 'Landmark', description: 'Winding emerald waterway bordered by pastel Venetian palazzi.', ticketEstimate: 10 },

  // Egypt
  { name: 'Great Pyramid of Giza', lat: 29.9792, lng: 31.1342, country: 'Egypt', countryCode: 'eg', category: 'Wonder', description: 'Last remaining ancient wonder standing golden against the desert sky.', ticketEstimate: 18 },
  { name: 'Great Sphinx', lat: 29.9753, lng: 31.1376, country: 'Egypt', countryCode: 'eg', category: 'Monument', description: 'Monumental limestone guardian carved at the Giza plateau.', ticketEstimate: 10 },

  // Australia
  { name: 'Sydney Opera House', lat: -33.8568, lng: 151.2153, country: 'Australia', countryCode: 'au', category: 'Landmark', description: 'Sculptural white sail shells gleaming on Sydney Harbour.', ticketEstimate: 30 },
  { name: 'Sydney Harbour Bridge', lat: -33.8523, lng: 151.2108, country: 'Australia', countryCode: 'au', category: 'Landmark', description: 'Steel arch bridge with exhilarating harbour lookout walks.', ticketEstimate: 0 },
  { name: 'Bondi Beach', lat: -33.8915, lng: 151.2767, country: 'Australia', countryCode: 'au', category: 'Beach', description: 'Golden crescent beach loved for surfing and coastal cliff walks.', ticketEstimate: 0 },
];

export function haversineKm(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number }
): number {
  const R = 6371;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const s1 = Math.sin(dLat / 2);
  const s2 = Math.sin(dLng / 2);
  const h =
    s1 * s1 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * s2 * s2;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
}

function searchCurated(query: string): GeoSearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return CURATED_LANDMARKS.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.country.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
  )
    .slice(0, 6)
    .map((p) => ({
      name: p.name,
      displayName: `${p.name}, ${p.country}`,
      lat: p.lat,
      lng: p.lng,
      country: p.country,
      countryCode: p.countryCode,
      category: p.category,
    }));
}

export async function searchLocations(
  query: string,
  near?: { lat: number; lng: number }
): Promise<GeoSearchResult[]> {
  const trimmed = query.trim();
  if (trimmed.length < 2) return [];

  const fallback = searchCurated(trimmed);
  try {
    const viewbox = near
      ? `&viewbox=${near.lng - 2},${near.lat + 2},${near.lng + 2},${near.lat - 2}`
      : '';
    const url = `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&limit=6&q=${encodeURIComponent(
      trimmed
    )}${viewbox}`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4500);
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
    clearTimeout(timer);
    if (!res.ok) return fallback;
    const json = (await res.json()) as Array<{
      display_name: string;
      name?: string;
      lat: string;
      lon: string;
      type?: string;
      address?: { country?: string; country_code?: string };
    }>;

    const results: GeoSearchResult[] = json.map((item) => {
      const shortName = item.name?.trim() || item.display_name.split(',')[0].trim();
      return {
        name: shortName,
        displayName: item.display_name,
        lat: parseFloat(item.lat),
        lng: parseFloat(item.lon),
        country: item.address?.country || item.display_name.split(',').slice(-1)[0].trim(),
        countryCode: item.address?.country_code || '',
        category: item.type || 'Place',
      };
    });

    if (results.length > 0) return results;
    return fallback;
  } catch {
    return fallback;
  }
}

export async function geocodeOne(
  query: string,
  near?: { lat: number; lng: number }
): Promise<GeoSearchResult | null> {
  const results = await searchLocations(query, near);
  return results[0] || null;
}

export async function fetchNearbySuggestions(
  center: { lat: number; lng: number },
  existingPlaces: PlaceItem[],
  countryName?: string
): Promise<PlaceItem[]> {
  const existingNames = new Set(existingPlaces.map((p) => p.name.toLowerCase().trim()));
  const suggestions: PlaceItem[] = [];

  // 1. Real-time Wikipedia Geosearch for popular nearby landmarks
  try {
    const wikiUrl = `https://en.wikipedia.org/w/api.php?action=query&list=geosearch&gscoord=${center.lat}|${center.lng}&gsradius=10000&gslimit=16&format=json&origin=*`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(wikiUrl, { signal: controller.signal });
    clearTimeout(timer);
    if (res.ok) {
      const data = (await res.json()) as {
        query?: {
          geosearch?: Array<{ pageid: number; title: string; lat: number; lon: number; dist: number }>;
        };
      };
      const items = data.query?.geosearch || [];
      const noiseRe = /(station|railway|subway|metro|school|hospital|road|street|avenue|bus stop|ward|constituency|postcode)/i;
      const picked = items
        .filter((item) => !noiseRe.test(item.title))
        .filter((item) => !existingNames.has(item.title.toLowerCase().trim()))
        .slice(0, 8);

      // Enrich with short Wikipedia extracts in one batched request
      let extracts: Record<string, string> = {};
      if (picked.length > 0) {
        try {
          const ids = picked.map((p) => p.pageid).join('|');
          const exUrl = `https://en.wikipedia.org/w/api.php?action=query&pageids=${ids}&prop=extracts&exintro=1&explaintext=1&exsentences=2&format=json&origin=*`;
          const exRes = await fetch(exUrl);
          if (exRes.ok) {
            const exData = (await exRes.json()) as {
              query?: { pages?: Record<string, { extract?: string }> };
            };
            Object.entries(exData.query?.pages || {}).forEach(([k, v]) => {
              if (v.extract) extracts[k] = v.extract.slice(0, 150);
            });
          }
        } catch {
          // ignore extract errors
        }
      }

      for (const item of picked) {
        if (suggestions.length >= 7) break;
        const already = suggestions.some((s) => s.name.toLowerCase() === item.title.toLowerCase());
        if (!already) {
          suggestions.push({
            id: `sug-wiki-${item.pageid}`,
            name: item.title,
            displayName: `${item.title}${countryName ? `, ${countryName}` : ''}`,
            lat: item.lat,
            lng: item.lon,
            country: countryName || '',
            category: 'Popular Nearby',
            description:
              extracts[String(item.pageid)] ||
              `Popular landmark about ${(item.dist / 1000).toFixed(1)} km from your main destination.`,
            suggested: true,
            booked: false,
            stayHours: 2,
            ticketEstimate: 12,
          });
        }
      }
    }
  } catch {
    // fallback below
  }

  // 2. Mix in curated nearby landmarks (within ~120km) for guaranteed rich suggestions
  const curatedNearby = CURATED_LANDMARKS.map((c) => ({
    ...c,
    dist: haversineKm(center, { lat: c.lat, lng: c.lng }),
  }))
    .filter((c) => c.dist < 140)
    .filter((c) => !existingNames.has(c.name.toLowerCase().trim()))
    .sort((a, b) => a.dist - b.dist);

  for (const c of curatedNearby) {
    if (suggestions.length >= 9) break;
    if (!suggestions.some((s) => s.name.toLowerCase() === c.name.toLowerCase())) {
      suggestions.unshift({
        id: `sug-cur-${c.name.replace(/\W+/g, '-').toLowerCase()}`,
        name: c.name,
        displayName: `${c.name}, ${c.country}`,
        lat: c.lat,
        lng: c.lng,
        country: c.country,
        countryCode: c.countryCode,
        category: c.category,
        description: c.description,
        suggested: true,
        booked: false,
        stayHours: 2.5,
        ticketEstimate: c.ticketEstimate,
      });
    }
  }

  return suggestions.slice(0, 8);
}
