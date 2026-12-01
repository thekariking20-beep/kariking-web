import { OfflineLocationEntry } from '../types';
import { haversineDistanceKm } from '../lib/geo';

export interface StoreAnchor {
  lat: number;
  lng: number;
  name?: string;
  address?: string;
  hasConfiguredCoordinates?: boolean;
}

/**
 * Self-contained offline lookup dataset of areas, towns, and pincodes
 * around Kari King's service region (zero external APIs or geocoding keys).
 *
 * How to add a new pointing area/pincode:
 * Append an entry to `OFFLINE_LOCATIONS` below with a unique `id`, `name`,
 * `area`, `city`, 6-digit `pincode`, `state`, and decimal `lat` / `lng`.
 */
export const OFFLINE_LOCATIONS: OfflineLocationEntry[] = [
  {
    id: 'adhiyamaan-nagar-635002',
    name: 'THE KARIKING PREMIUM MEAT SHOP (Krishnagiri Town)',
    area: 'Shop No 14, Adhiyamaan Nagar, Rayakottai Rd, Wahab Nagar, Kathujuganapalli',
    city: 'Krishnagiri',
    pincode: '635002',
    state: 'Tamil Nadu',
    lat: 12.5287,
    lng: 78.2055,
    aliases: [
      'adhiyamaan nagar',
      'adhiyaman nagar',
      'adhiyamaan',
      'adhiyaman',
      'wahab nagar',
      'rayakottai road',
      'rayakottai rd',
      'shop no 14',
      'mrf tyre showroom',
      '1/149-14',
      'the kariking premium meat shop',
      'kariking',
      'kari king',
    ],
  },
  {
    id: 'kattiganapalli-635002',
    name: 'Kathujuganapalli / Kattiganapalli',
    area: 'Kathujuganapalli, Krishnagiri',
    city: 'Krishnagiri',
    pincode: '635002',
    state: 'Tamil Nadu',
    lat: 12.5278,
    lng: 78.2054,
    aliases: ['kathujuganapalli', 'kattiganapalli'],
  },
  {
    id: 'tnhb-635001',
    name: 'TNHB / Rayakottai Rd East',
    area: 'TNHB Phase, Rayakottai Rd, Krishnagiri',
    city: 'Krishnagiri',
    pincode: '635001',
    state: 'Tamil Nadu',
    lat: 12.5260,
    lng: 78.2152,
    aliases: ['tnhb', 'tnhb phase'],
  },
  {
    id: 'cooperative-colony-635001',
    name: 'Co-operative Colony',
    area: 'Co-operative Colony, Krishnagiri',
    city: 'Krishnagiri',
    pincode: '635001',
    state: 'Tamil Nadu',
    lat: 12.5239,
    lng: 78.2141,
    aliases: ['co-operative colony', 'cooperative colony', 'coop colony'],
  },
  {
    id: 'oldpet-635001',
    name: 'Oldpet / GH Hospital',
    area: 'Oldpet, Krishnagiri',
    city: 'Krishnagiri',
    pincode: '635001',
    state: 'Tamil Nadu',
    lat: 12.5190,
    lng: 78.2130,
    aliases: ['oldpet', 'old pet', 'gh hospital'],
  },
  {
    id: 'krishnagiri-635001',
    name: 'Krishnagiri Town (New Bus Stand)',
    area: 'Krishnagiri New Bus Stand',
    city: 'Krishnagiri',
    pincode: '635001',
    state: 'Tamil Nadu',
    lat: 12.5186,
    lng: 78.2137,
    aliases: ['krishnagiri', 'krishnagiri town', 'new bus stand'],
  },
  {
    id: 'londonpet-635002',
    name: 'Londonpet',
    area: 'Londonpet, Krishnagiri',
    city: 'Krishnagiri',
    pincode: '635002',
    state: 'Tamil Nadu',
    lat: 12.5180,
    lng: 78.2250,
    aliases: ['londonpet', 'londenpet'],
  },
  {
    id: 'venkatapuram-635001',
    name: 'Venkatapuram',
    area: 'Venkatapuram, Krishnagiri',
    city: 'Krishnagiri',
    pincode: '635001',
    state: 'Tamil Nadu',
    lat: 12.5329,
    lng: 78.1948,
    aliases: ['venkatapuram'],
  },
  {
    id: 'chinnabatakanapalli-635119',
    name: 'Chinnabatakanapalli',
    area: 'Chinnabatakanapalli, Soolagiri TK',
    city: 'Krishnagiri',
    pincode: '635119',
    state: 'Tamil Nadu',
    lat: 12.6695,
    lng: 78.0215,
    aliases: [
      'chinnabatakanapalli',
      'chinnabattanapalli',
      'chinna batanapalli',
      'chinnabattaganapalli',
      'batakanapalli',
      'battanapalli',
    ],
  },
  {
    id: 'soolagiri-635117',
    name: 'Soolagiri / Shoolagiri',
    area: 'Soolagiri Bus Stand & NH-44',
    city: 'Krishnagiri',
    pincode: '635117',
    state: 'Tamil Nadu',
    lat: 12.6650,
    lng: 78.0120,
    aliases: ['soolagiri', 'shoolagiri', 'sulagiri', 'soolagiri tk', 'shoolagiri tk', 'soolagiri bus stand'],
  },
  {
    id: 'koneripalli-635117',
    name: 'Koneripalli',
    area: 'Koneripalli, Soolagiri TK',
    city: 'Krishnagiri',
    pincode: '635117',
    state: 'Tamil Nadu',
    lat: 12.6815,
    lng: 78.0480,
    aliases: ['koneripalli', 'koneripally'],
  },
  {
    id: 'athimugam-635105',
    name: 'Athimugam',
    area: 'Athimugam, Soolagiri TK',
    city: 'Krishnagiri',
    pincode: '635105',
    state: 'Tamil Nadu',
    lat: 12.7140,
    lng: 78.0360,
    aliases: ['athimugam', 'attimugam'],
  },
  {
    id: 'uddanapalli-635119',
    name: 'Uddanapalli',
    area: 'Uddanapalli, Soolagiri TK',
    city: 'Krishnagiri',
    pincode: '635119',
    state: 'Tamil Nadu',
    lat: 12.6340,
    lng: 77.9680,
    aliases: ['uddanapalli', 'udhanapalli', 'udanapalli'],
  },
  {
    id: 'kamandoddi-635109',
    name: 'Kamandoddi',
    area: 'Kamandoddi, NH-44',
    city: 'Krishnagiri',
    pincode: '635109',
    state: 'Tamil Nadu',
    lat: 12.6910,
    lng: 77.9520,
    aliases: ['kamandoddi', 'kamanthotti'],
  },
  {
    id: 'perandapalli-635109',
    name: 'Perandapalli',
    area: 'Perandapalli Forest Checkpost',
    city: 'Hosur',
    pincode: '635109',
    state: 'Tamil Nadu',
    lat: 12.7040,
    lng: 77.9020,
    aliases: ['perandapalli', 'perandapally'],
  },
  {
    id: 'berigai-635105',
    name: 'Berigai',
    area: 'Berigai Town',
    city: 'Krishnagiri',
    pincode: '635105',
    state: 'Tamil Nadu',
    lat: 12.7710,
    lng: 78.0460,
    aliases: ['berigai', 'berikai'],
  },
  {
    id: 'kelamangalam-635113',
    name: 'Kelamangalam',
    area: 'Kelamangalam Town',
    city: 'Krishnagiri',
    pincode: '635113',
    state: 'Tamil Nadu',
    lat: 12.6010,
    lng: 77.8540,
    aliases: ['kelamangalam', 'kelamangalam road'],
  },
  {
    id: 'gurubarapalli-635115',
    name: 'Gurubarapalli',
    area: 'Gurubarapalli, NH-44',
    city: 'Krishnagiri',
    pincode: '635115',
    state: 'Tamil Nadu',
    lat: 12.5910,
    lng: 78.1320,
    aliases: ['gurubarapalli', 'guruparapalli'],
  },
  {
    id: 'veppanapalli-635121',
    name: 'Veppanapalli',
    area: 'Veppanapalli Town',
    city: 'Krishnagiri',
    pincode: '635121',
    state: 'Tamil Nadu',
    lat: 12.7030,
    lng: 78.1790,
    aliases: ['veppanapalli', 'veppanapally'],
  },
  {
    id: 'rayakottai-635116',
    name: 'Rayakottai',
    area: 'Rayakottai Town',
    city: 'Krishnagiri',
    pincode: '635116',
    state: 'Tamil Nadu',
    lat: 12.5170,
    lng: 77.9430,
    aliases: ['rayakottai', 'royakottai'],
  },
  {
    id: 'hosur-635109',
    name: 'Hosur Town',
    area: 'Hosur Bus Stand & M.G. Road',
    city: 'Hosur',
    pincode: '635109',
    state: 'Tamil Nadu',
    lat: 12.7409,
    lng: 77.8253,
    aliases: ['hosur', 'hosur town', 'mg road'],
  },
  {
    id: 'mathigiri-635110',
    name: 'Mathigiri',
    area: 'Mathigiri, Hosur',
    city: 'Hosur',
    pincode: '635110',
    state: 'Tamil Nadu',
    lat: 12.7070,
    lng: 77.8120,
    aliases: ['mathigiri', 'madhigiri'],
  },
  {
    id: 'sipcot-hosur-635126',
    name: 'SIPCOT Hosur',
    area: 'SIPCOT Phase 1 & 2, Hosur',
    city: 'Hosur',
    pincode: '635126',
    state: 'Tamil Nadu',
    lat: 12.7685,
    lng: 77.7980,
    aliases: ['sipcot', 'hosur sipcot', 'mookandapalli'],
  },
  {
    id: 'zuzuvadi-635126',
    name: 'Zuzuvadi',
    area: 'Zuzuvadi Border, Hosur',
    city: 'Hosur',
    pincode: '635126',
    state: 'Tamil Nadu',
    lat: 12.7760,
    lng: 77.7790,
    aliases: ['zuzuvadi', 'jujuwadi'],
  },
  {
    id: 'bagalur-635103',
    name: 'Bagalur',
    area: 'Bagalur Town, Hosur TK',
    city: 'Hosur',
    pincode: '635103',
    state: 'Tamil Nadu',
    lat: 12.8380,
    lng: 77.8780,
    aliases: ['bagalur', 'bagalur road'],
  },
  {
    id: 'denkanikottai-635107',
    name: 'Denkanikottai',
    area: 'Denkanikottai Town',
    city: 'Krishnagiri',
    pincode: '635107',
    state: 'Tamil Nadu',
    lat: 12.5260,
    lng: 77.7850,
    aliases: ['denkanikottai', 'thenkanikottai'],
  },
  {
    id: 'kaveripattinam-635112',
    name: 'Kaveripattinam',
    area: 'Kaveripattinam Town',
    city: 'Krishnagiri',
    pincode: '635112',
    state: 'Tamil Nadu',
    lat: 12.4230,
    lng: 78.2150,
    aliases: ['kaveripattinam', 'kaveripatnam'],
  },
  {
    id: 'bargur-635104',
    name: 'Bargur',
    area: 'Bargur Town',
    city: 'Krishnagiri',
    pincode: '635104',
    state: 'Tamil Nadu',
    lat: 12.5440,
    lng: 78.3610,
    aliases: ['bargur'],
  },
];

function extractPincode(text?: string): string {
  const match = (text || '').match(/\b(\d{6})\b/);
  return match ? match[1] : '';
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function getEntryTokens(entry: OfflineLocationEntry): string[] {
  const baseName = entry.name.split('(')[0].trim().toLowerCase();
  return Array.from(new Set([baseName, ...(entry.aliases || []).map((a) => a.toLowerCase())]))
    .filter((t) => t.length >= 4)
    .sort((a, b) => b.length - a.length);
}

/**
 * True when `token` appears in `text` as a standalone locality word/phrase
 * rather than only as the prefix of a highway/road name (e.g. "Hosur Main Road").
 */
function matchesLocalityInStreet(street: string, entry: OfflineLocationEntry): boolean {
  const tokens = getEntryTokens(entry);
  for (const token of tokens) {
    const escaped = escapeRegex(token);
    const wordRe = new RegExp(`(?:^|[^a-z0-9])${escaped}(?:$|[^a-z0-9])`, 'i');
    if (!wordRe.test(street)) continue;

    // If token is a major town/district name only used as a road name (e.g. "Krishnagiri Main Road", "Hosur Road"),
    // check whether it also appears without a road suffix.
    const withoutRoadRefs = street.replace(
      new RegExp(`(?:^|[^a-z0-9])${escaped}\\s+(?:main\\s+)?(?:road|rd|highway|nh|bypass|cross|street|st|lane|avenue)(?:$|[^a-z0-9])`, 'gi'),
      ' '
    );
    if (wordRe.test(withoutRoadRefs)) {
      return true;
    }
  }
  return false;
}

/**
 * Return the offline location dataset synchronized with the Admin's live store coordinates
 * and sorted from nearest to farthest from the store.
 */
export function getLocationsForStore(store?: StoreAnchor | null): OfflineLocationEntry[] {
  if (!store || !Number.isFinite(store.lat) || !Number.isFinite(store.lng)) {
    return OFFLINE_LOCATIONS;
  }

  const addrLower = (store.address || '').toLowerCase();
  const isPrimaryRegion =
    !addrLower ||
    addrLower.includes('adhiyamaan') ||
    addrLower.includes('adhiyaman') ||
    addrLower.includes('wahab nagar') ||
    addrLower.includes('kathujuganapalli') ||
    addrLower.includes('kattiganapalli') ||
    addrLower.includes('rayakottai') ||
    addrLower.includes('635002') ||
    addrLower.includes('kariking');

  const storeNameLower = (store.name || '').trim().toLowerCase();
  const isDistinctStoreName =
    storeNameLower.length >= 4 &&
    !['krishnagiri', 'soolagiri', 'hosur', 'tamil nadu'].includes(storeNameLower);

  let entries = OFFLINE_LOCATIONS.map((entry) => {
    if (entry.id === 'adhiyamaan-nagar-635002' && isPrimaryRegion) {
      return {
        ...entry,
        ...(store.name ? { name: store.name } : {}),
        ...(store.address ? { area: store.address } : {}),
        lat: store.lat,
        lng: store.lng,
        aliases: Array.from(
          new Set([
            ...(entry.aliases || []),
            ...(isDistinctStoreName ? [storeNameLower] : []),
          ])
        ),
      };
    }
    return entry;
  });

  if (!isPrimaryRegion) {
    const storeEntry: OfflineLocationEntry = {
      id: 'store-primary-location',
      name: store.name || 'THE KARIKING PREMIUM MEAT SHOP (Krishnagiri Town)',
      area: store.address || 'Primary Store Location',
      city: 'Krishnagiri',
      pincode: extractPincode(store.address) || '635002',
      state: 'Tamil Nadu',
      lat: store.lat,
      lng: store.lng,
      aliases: Array.from(
        new Set([
          'kariking',
          'kari king',
          ...(isDistinctStoreName ? [storeNameLower] : []),
        ])
      ),
    };
    entries = [storeEntry, ...entries];
  }

  return [...entries].sort((a, b) => {
    const distA = haversineDistanceKm(a.lat, a.lng, store.lat, store.lng);
    const distB = haversineDistanceKm(b.lat, b.lng, store.lat, store.lng);
    return distA - distB;
  });
}

/**
 * Filter local dataset by name, area, city, alias, or pincode prefix.
 */
export function searchOfflineLocations(
  query: string,
  store?: StoreAnchor | null
): OfflineLocationEntry[] {
  const locations = getLocationsForStore(store);
  const q = query.trim().toLowerCase();
  if (!q) return locations;

  return locations.filter((entry) => {
    const haystack = [
      entry.name,
      entry.area,
      entry.city,
      entry.pincode,
      ...(entry.aliases || []),
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

/**
 * Resolve offline coordinates from free-text address fields (`pincode`, `street`, `city`).
 * Used both for custom address entry and backward-compatible resolution of legacy saved addresses.
 */
export function resolveOfflineCoordinates(
  params: {
    street?: string;
    city?: string;
    pincode?: string;
  },
  store?: StoreAnchor | null
): {
  lat: number;
  lng: number;
  matchedEntry: OfflineLocationEntry;
  matchType: 'area' | 'pincode' | 'city';
} | null {
  const street = (params.street || '').trim().toLowerCase();
  const city = (params.city || '').trim().toLowerCase();
  const pincode = (params.pincode || '').trim();
  const locations = getLocationsForStore(store);

  // 1. Exact 6-digit pincode match takes priority when known, refined by street/city within that pincode
  if (/^\d{6}$/.test(pincode)) {
    const pinMatches = locations.filter((entry) => entry.pincode === pincode);
    if (pinMatches.length > 0) {
      if (street) {
        const streetInPin = pinMatches.find((entry) => matchesLocalityInStreet(street, entry));
        if (streetInPin) {
          return {
            lat: streetInPin.lat,
            lng: streetInPin.lng,
            matchedEntry: streetInPin,
            matchType: 'area',
          };
        }

        // Handle borderline Krishnagiri sub-localities where pincode 635001/635002 overlaps (e.g. Kattiganapalli - 635002)
        if (pincode.startsWith('63500')) {
          const nearbySubLocality = locations.find(
            (entry) =>
              entry.pincode.startsWith('63500') &&
              entry.id !== 'krishnagiri-635001' &&
              matchesLocalityInStreet(street, entry)
          );
          if (nearbySubLocality) {
            return {
              lat: nearbySubLocality.lat,
              lng: nearbySubLocality.lng,
              matchedEntry: nearbySubLocality,
              matchType: 'area',
            };
          }
        }
      }

      if (city) {
        const cityInPin = pinMatches.find((entry) => {
          const baseName = entry.name.split('(')[0].trim().toLowerCase();
          return (
            baseName === city ||
            baseName.startsWith(`${city} `) ||
            (entry.aliases || []).some((a) => a.toLowerCase() === city)
          );
        });
        if (cityInPin) {
          return {
            lat: cityInPin.lat,
            lng: cityInPin.lng,
            matchedEntry: cityInPin,
            matchType: 'pincode',
          };
        }
      }

      return {
        lat: pinMatches[0].lat,
        lng: pinMatches[0].lng,
        matchedEntry: pinMatches[0],
        matchType: 'pincode',
      };
    }
  }

  // 2. Locality / alias match in street text (skipping road names like "Hosur Main Road" or bare district "Krishnagiri")
  if (street) {
    const areaMatch = locations.find((entry) => {
      if (entry.id === 'krishnagiri-635001') {
        return street.includes('krishnagiri town') || street.includes('krishnagiri new bus stand');
      }
      return matchesLocalityInStreet(street, entry);
    });
    if (areaMatch) {
      return {
        lat: areaMatch.lat,
        lng: areaMatch.lng,
        matchedEntry: areaMatch,
        matchType: 'area',
      };
    }
  }

  // 3. Fallback: match explicit town names in city (avoid snapping district name "Krishnagiri" to Krishnagiri Town 27 km away)
  if (city) {
    const isGenericDistrict = city === 'krishnagiri' && pincode !== '635001';
    if (!isGenericDistrict) {
      const cityMatch =
        locations.find((entry) => {
          const baseName = entry.name.split('(')[0].trim().toLowerCase();
          return baseName === city || baseName.startsWith(`${city} `);
        }) ||
        locations.find((entry) =>
          (entry.aliases || []).some((a) => a.toLowerCase() === city)
        );
      if (cityMatch) {
        return {
          lat: cityMatch.lat,
          lng: cityMatch.lng,
          matchedEntry: cityMatch,
          matchType: 'city',
        };
      }
    }
  }

  return null;
}

/**
 * Find the closest known locality from the offline dataset to label GPS or radar-picked coordinates.
 */
export function findNearestOfflineLocation(
  lat: number,
  lng: number,
  store?: StoreAnchor | null
): { entry: OfflineLocationEntry; distanceKm: number } {
  const locations = getLocationsForStore(store);
  let bestEntry = locations[0];
  let bestDistance = Infinity;

  for (const entry of locations) {
    const dist = haversineDistanceKm(lat, lng, entry.lat, entry.lng);
    if (dist < bestDistance) {
      bestDistance = dist;
      bestEntry = entry;
    }
  }

  return { entry: bestEntry, distanceKm: bestDistance };
}
