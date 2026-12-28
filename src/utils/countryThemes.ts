import type { CountryTheme } from '../types';

export const COUNTRY_THEMES: Record<string, CountryTheme> = {
  default: {
    key: 'default',
    countryName: 'Worldwide',
    headline: 'Paint Your Next Horizon',
    subtitle: 'Enter any destination across the globe and watch the canvas transform.',
    bgGradient: 'linear-gradient(135deg, #e0f7ff 0%, #f0f9ff 38%, #fef3f8 72%, #ecfdf5 100%)',
    accentColor: '#0284c7',
    accentSoft: '#e0f2fe',
    cardBorder: 'rgba(14, 165, 233, 0.28)',
    motifs: ['Mountains', 'Rivers', 'Monuments', 'Clouds'],
    swatch: ['#98EDFA', '#bae6fd', '#fce7f3', '#d1fae5'],
    landmarks: ['Alpine Peaks', 'Sailing Rivers', 'Iconic Bridges'],
  },
  india: {
    key: 'india',
    countryName: 'India',
    headline: 'Incredible India Watercolor',
    subtitle: 'Taj Mahal, Royal Elephants, Desert Camels, Himalayas, Mumbai & Kolkata vibes.',
    bgGradient: 'linear-gradient(135deg, #fff1e6 0%, #ffe8d6 34%, #fef9ef 64%, #e6f7f2 100%)',
    accentColor: '#c2410c',
    accentSoft: '#ffedd5',
    cardBorder: 'rgba(234, 88, 12, 0.28)',
    motifs: ['Taj Mahal', 'Himalayas', 'Elephants', 'Camels', 'Mumbai', 'Kolkata'],
    swatch: ['#fed7aa', '#fbcfe8', '#fde68a', '#a7f3d0'],
    landmarks: ['Taj Mahal', 'Himalayan Peaks', 'Gateway of India', 'Howrah Bridge', 'Jaipur Forts'],
  },
  uk: {
    key: 'uk',
    countryName: 'United Kingdom',
    headline: 'Royal Britain & Magical Highlands',
    subtitle: 'London Bridge, Scottish Castles, Misty Lochs & Harry Potter magic.',
    bgGradient: 'linear-gradient(135deg, #eef2ff 0%, #e0f2fe 36%, #f5f3ff 68%, #ecfdf5 100%)',
    accentColor: '#4338ca',
    accentSoft: '#e0e7ff',
    cardBorder: 'rgba(79, 70, 229, 0.26)',
    motifs: ['London Bridge', 'Scotland Highlands', 'Wizard Magic', 'Red Bus'],
    swatch: ['#c7d2fe', '#bae6fd', '#ddd6fe', '#bbf7d0'],
    landmarks: ['Tower Bridge', 'Big Ben', 'Edinburgh Castle', 'Glenfinnan Viaduct', 'London Eye'],
  },
  usa: {
    key: 'usa',
    countryName: 'United States',
    headline: 'Stars, Skylines & Open Roads',
    subtitle: 'New York Liberty, Washington Monuments, Golden Bridges & Grand Canyons.',
    bgGradient: 'linear-gradient(135deg, #e0f2fe 0%, #fefce8 40%, #ffe4e6 74%, #f0f9ff 100%)',
    accentColor: '#1d4ed8',
    accentSoft: '#dbeafe',
    cardBorder: 'rgba(37, 99, 235, 0.26)',
    motifs: ['New York Skyline', 'Statue of Liberty', 'Washington Capitol', 'Canyons'],
    swatch: ['#bfdbfe', '#fecdd3', '#fef08a', '#e0f2fe'],
    landmarks: ['Statue of Liberty', 'Times Square', 'Washington Monument', 'Golden Gate Bridge'],
  },
  france: {
    key: 'france',
    countryName: 'France',
    headline: 'Art, Lavender & Parisian Skies',
    subtitle: 'Eiffel Tower, Seine River, Hot Air Balloons & Provence Pastels.',
    bgGradient: 'linear-gradient(135deg, #fdf2f8 0%, #f3e8ff 38%, #e0f2fe 74%, #fff7ed 100%)',
    accentColor: '#9333ea',
    accentSoft: '#f3e8ff',
    cardBorder: 'rgba(147, 51, 234, 0.25)',
    motifs: ['Eiffel Tower', 'Seine River', 'Lavender', 'Hot Air Balloons'],
    swatch: ['#fbcfe8', '#e9d5ff', '#bae6fd', '#fed7aa'],
    landmarks: ['Eiffel Tower', 'Louvre Museum', 'Montmartre', 'River Seine'],
  },
  japan: {
    key: 'japan',
    countryName: 'Japan',
    headline: 'Sakura & Misty Fuji Horizons',
    subtitle: 'Mount Fuji, Cherry Blossoms, Torii Gates & Peaceful Rivers.',
    bgGradient: 'linear-gradient(135deg, #fff1f2 0%, #fce7f3 38%, #f0f9ff 72%, #ecfdf5 100%)',
    accentColor: '#be123c',
    accentSoft: '#ffe4e6',
    cardBorder: 'rgba(225, 29, 72, 0.24)',
    motifs: ['Mt. Fuji', 'Cherry Blossoms', 'Torii Gate', 'Lanterns'],
    swatch: ['#fecdd3', '#fbcfe8', '#bae6fd', '#bbf7d0'],
    landmarks: ['Mount Fuji', 'Fushimi Inari', 'Shibuya Crossing', 'Kyoto Bamboo Forest'],
  },
  italy: {
    key: 'italy',
    countryName: 'Italy',
    headline: 'La Dolce Vita Watercolor',
    subtitle: 'Roman Colosseum, Venetian Canals, Tuscan Hills & Coastal Cliffs.',
    bgGradient: 'linear-gradient(135deg, #fefce8 0%, #ffedd5 38%, #ecfdf5 72%, #e0f2fe 100%)',
    accentColor: '#15803d',
    accentSoft: '#dcfce7',
    cardBorder: 'rgba(21, 128, 61, 0.24)',
    motifs: ['Colosseum', 'Venice Gondola', 'Cypress Hills', 'Mediterranean Sea'],
    swatch: ['#fef08a', '#fed7aa', '#bbf7d0', '#bae6fd'],
    landmarks: ['Colosseum', 'Trevi Fountain', 'Grand Canal', 'Leaning Tower of Pisa'],
  },
  australia: {
    key: 'australia',
    countryName: 'Australia',
    headline: 'Sunlit Reefs & Coastal Sails',
    subtitle: 'Sydney Opera House, Great Barrier Reef, Golden Sands & Kangaroos.',
    bgGradient: 'linear-gradient(135deg, #e0f7ff 0%, #ecfeff 40%, #fef9c3 75%, #ffedd5 100%)',
    accentColor: '#0e7490',
    accentSoft: '#cffafe',
    cardBorder: 'rgba(8, 145, 178, 0.26)',
    motifs: ['Opera House', 'Coral Reef', 'Kangaroo', 'Surf Waves'],
    swatch: ['#a5f3fc', '#bae6fd', '#fef08a', '#fed7aa'],
    landmarks: ['Sydney Opera House', 'Harbour Bridge', 'Great Barrier Reef', 'Uluru'],
  },
  egypt: {
    key: 'egypt',
    countryName: 'Egypt',
    headline: 'Golden Sands & Nile Dreams',
    subtitle: 'Great Pyramids, Sphinx, Nile Sailboats & Desert Camels.',
    bgGradient: 'linear-gradient(135deg, #fef9c3 0%, #fde68a 26%, #fff7ed 62%, #e0f2fe 100%)',
    accentColor: '#b45309',
    accentSoft: '#fef3c7',
    cardBorder: 'rgba(217, 119, 6, 0.28)',
    motifs: ['Pyramids', 'Nile River', 'Camels', 'Palm Oasis'],
    swatch: ['#fde68a', '#fed7aa', '#bae6fd', '#d9f99d'],
    landmarks: ['Great Pyramid of Giza', 'Great Sphinx', 'Nile River', 'Luxor Temple'],
  },
  switzerland: {
    key: 'switzerland',
    countryName: 'Switzerland',
    headline: 'Alpine Peaks & Emerald Lakes',
    subtitle: 'Snowy Alps, Scenic Trains, Wildflower Meadows & Mirror Lakes.',
    bgGradient: 'linear-gradient(135deg, #f0f9ff 0%, #ecfdf5 42%, #fdf2f8 78%, #e0e7ff 100%)',
    accentColor: '#0f766e',
    accentSoft: '#ccfbf1',
    cardBorder: 'rgba(13, 148, 136, 0.24)',
    motifs: ['Matterhorn', 'Scenic Train', 'Alpine Lake', 'Wildflowers'],
    swatch: ['#bae6fd', '#99f6e4', '#e0e7ff', '#fce7f3'],
    landmarks: ['Matterhorn', 'Lake Geneva', 'Jungfraujoch', 'Chapel Bridge'],
  },
  spain: {
    key: 'spain',
    countryName: 'Spain',
    headline: 'Sun-Drenched Plazas & Sea',
    subtitle: 'Sagrada Familia, Andalusian Arches, Terracotta Roofs & Coastlines.',
    bgGradient: 'linear-gradient(135deg, #fff7ed 0%, #ffe4e6 38%, #fef9c3 72%, #e0f2fe 100%)',
    accentColor: '#dc2626',
    accentSoft: '#fee2e2',
    cardBorder: 'rgba(220, 38, 38, 0.24)',
    motifs: ['Sagrada Familia', 'Arches', 'Orange Groves', 'Sun Coast'],
    swatch: ['#fecaca', '#fed7aa', '#fef08a', '#bae6fd'],
    landmarks: ['Sagrada Familia', 'Alhambra', 'Park Güell', 'Plaza de España'],
  },
  greece: {
    key: 'greece',
    countryName: 'Greece',
    headline: 'Aegean Blue & Whitewashed Domes',
    subtitle: 'Santorini Caldera, Parthenon Marble, Olive Groves & Sparkling Seas.',
    bgGradient: 'linear-gradient(135deg, #e0f2fe 0%, #ffffff 42%, #dbeafe 76%, #f0fdfa 100%)',
    accentColor: '#0369a1',
    accentSoft: '#e0f2fe',
    cardBorder: 'rgba(3, 105, 161, 0.26)',
    motifs: ['Blue Domes', 'Acropolis', 'Aegean Sea', 'Olive Branch'],
    swatch: ['#bae6fd', '#e0f2fe', '#c7d2fe', '#ccfbf1'],
    landmarks: ['Santorini Oia', 'Acropolis', 'Mykonos Windmills', 'Navagio Beach'],
  },
};

const KEYWORD_TO_THEME: Array<[RegExp, string]> = [
  [/\b(india|taj|agra|delhi|mumbai|kolkata|jaipur|goa|kerala|himalaya|varanasi|bangalore|bengaluru|chennai|udaipur|shimla|manali|darjeeling|hyderabad|pune|ladakh|rishikesh|amritsar)\b/i, 'india'],
  [/\b(uk|united kingdom|england|britain|london|scotland|edinburgh|glasgow|oxford|cambridge|hogwarts|harry potter|manchester|liverpool|stonehenge|bath|wales|cardiff|belfast|york)\b/i, 'uk'],
  [/\b(usa|united states|america|new york|nyc|manhattan|brooklyn|washington|california|san francisco|los angeles|miami|chicago|las vegas|seattle|boston|orlando|grand canyon|yellowstone|hawaii|texas)\b/i, 'usa'],
  [/\b(france|paris|eiffel|louvre|nice|lyon|marseille|provence|bordeaux|normandy|versailles|seine|montmartre|chamonix)\b/i, 'france'],
  [/\b(japan|tokyo|kyoto|osaka|fuji|hiroshima|nara|sapporo|shibuya|okinawa|hakone|kanazawa)\b/i, 'japan'],
  [/\b(italy|rome|venice|florence|milan|naples|pisa|amalfi|tuscany|colosseum|vatican|sicily|verona|bologna)\b/i, 'italy'],
  [/\b(australia|sydney|melbourne|brisbane|perth|cairns|opera house|reef|uluru|tasmania|adelaide|gold coast)\b/i, 'australia'],
  [/\b(egypt|cairo|giza|pyramid|sphinx|luxor|aswan|nile|alexandria|sharm)\b/i, 'egypt'],
  [/\b(switzerland|swiss|zurich|geneva|interlaken|zermatt|lucerne|bern|matterhorn|alps|jungfrau)\b/i, 'switzerland'],
  [/\b(spain|barcelona|madrid|seville|granada|valencia|ibiza|mallorca|sagrada|alhambra|bilbao)\b/i, 'spain'],
  [/\b(greece|athens|santorini|mykonos|crete|rhodes|acropolis|parthenon|corfu)\b/i, 'greece'],
];

const CODE_TO_THEME: Record<string, string> = {
  in: 'india',
  gb: 'uk',
  uk: 'uk',
  us: 'usa',
  fr: 'france',
  jp: 'japan',
  it: 'italy',
  au: 'australia',
  eg: 'egypt',
  ch: 'switzerland',
  es: 'spain',
  gr: 'greece',
};

const DYNAMIC_PALETTES = [
  {
    bgGradient: 'linear-gradient(135deg, #e0f7ff 0%, #ede9fe 42%, #ecfdf5 78%, #fef3c7 100%)',
    accentColor: '#4f46e5',
    accentSoft: '#e0e7ff',
    swatch: ['#bae6fd', '#ddd6fe', '#a7f3d0', '#fde68a'],
  },
  {
    bgGradient: 'linear-gradient(135deg, #f0fdfa 0%, #e0f2fe 38%, #fce7f3 75%, #fff7ed 100%)',
    accentColor: '#0f766e',
    accentSoft: '#ccfbf1',
    swatch: ['#99f6e4', '#bae6fd', '#fbcfe8', '#fed7aa'],
  },
  {
    bgGradient: 'linear-gradient(135deg, #fef3c7 0%, #ffedd5 36%, #e0e7ff 74%, #ecfdf5 100%)',
    accentColor: '#b45309',
    accentSoft: '#fef3c7',
    swatch: ['#fde68a', '#fed7aa', '#c7d2fe', '#bbf7d0'],
  },
];

export function resolveCountryTheme(
  text: string,
  countryCode?: string,
  countryName?: string
): CountryTheme {
  const code = countryCode?.toLowerCase().trim();
  if (code && CODE_TO_THEME[code]) {
    return COUNTRY_THEMES[CODE_TO_THEME[code]];
  }

  const combined = `${text} ${countryName || ''}`;
  for (const [regex, key] of KEYWORD_TO_THEME) {
    if (regex.test(combined)) {
      return COUNTRY_THEMES[key];
    }
  }

  if (countryName && countryName.trim().length > 1) {
    let hash = 0;
    for (let i = 0; i < countryName.length; i++) {
      hash = (hash * 31 + countryName.charCodeAt(i)) % DYNAMIC_PALETTES.length;
    }
    const palette = DYNAMIC_PALETTES[Math.abs(hash)];
    return {
      key: 'dynamic',
      countryName: countryName.trim(),
      headline: `Exploring ${countryName.trim()}`,
      subtitle: `A custom watercolor travel canvas inspired by ${countryName.trim()}'s landscapes, rivers & heritage.`,
      bgGradient: palette.bgGradient,
      accentColor: palette.accentColor,
      accentSoft: palette.accentSoft,
      cardBorder: `${palette.accentColor}38`,
      motifs: ['Scenic Peaks', 'Rivers', 'Monuments', 'Local Heritage'],
      swatch: palette.swatch,
      landmarks: [text.trim() || countryName.trim()],
    };
  }

  return COUNTRY_THEMES.default;
}
