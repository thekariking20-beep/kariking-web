import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { STORE_CONFIG } from '../config/storeConfig';
import { StoreLocation, SystemSettings } from '../types';

export const LEGACY_PLACEHOLDER_ADDRESS = '123 Market Road, City Center';
export const LEGACY_SOOLAGIRI_ADDRESS = 'Chinnabatakanapalli, Soolagiri TK, Krishnagiri, Tamil Nadu - 635119';
export const LEGACY_PLACEHOLDER_PHONE = '+91 90000 00000';
export const LEGACY_PLACEHOLDER_EMAIL = 'admin@kariking.in';

export const DEFAULT_STORE_FULL_ADDRESS = `${STORE_CONFIG.address}, ${STORE_CONFIG.area}, ${STORE_CONFIG.city}, ${STORE_CONFIG.state} - ${STORE_CONFIG.pincode}`;

export const DEFAULT_SYSTEM_SETTINGS: SystemSettings = {
  business: {
    storeName: STORE_CONFIG.name,
    storeAddress: DEFAULT_STORE_FULL_ADDRESS,
    contactNumber: STORE_CONFIG.phone,
    contactEmail: STORE_CONFIG.email,
    openingHours: '07:00 AM - 09:00 PM',
    storeLat: STORE_CONFIG.lat,
    storeLng: STORE_CONFIG.lng,
    gst: STORE_CONFIG.gst,
  },
  orders: {
    minOrderAmount: STORE_CONFIG.defaultMinOrderAmount,
    deliveryFee: STORE_CONFIG.defaultDeliveryFee,
    freeDeliveryThreshold: STORE_CONFIG.defaultFreeDeliveryThreshold,
  },
  delivery: {
    enabled: true,
    maxRadiusKm: STORE_CONFIG.defaultMaxRadiusKm,
    autoAssign: false,
  },
  notifications: {
    newOrderAlerts: true,
    deliveryUpdates: true,
    kycRequests: true,
  },
  security: {
    requireOtp: true,
  },
  updatedAt: new Date().toISOString(),
};

export function hasLegacyPlaceholderBusiness(raw?: Partial<SystemSettings> | null): boolean {
  if (!raw?.business) return false;
  const addr = typeof raw.business.storeAddress === 'string' ? raw.business.storeAddress.trim() : '';
  const phone = typeof raw.business.contactNumber === 'string' ? raw.business.contactNumber.trim() : '';
  const email = typeof raw.business.contactEmail === 'string' ? raw.business.contactEmail.trim() : '';
  return (
    addr === LEGACY_PLACEHOLDER_ADDRESS ||
    addr === LEGACY_SOOLAGIRI_ADDRESS ||
    phone === LEGACY_PLACEHOLDER_PHONE ||
    email === LEGACY_PLACEHOLDER_EMAIL
  );
}

function toFiniteNumber(value: unknown): number | null {
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : null;
  }
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (!trimmed) return null;
    const parsed = Number(trimmed);
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
}

/**
 * Safely deep-merges a Firestore `settings/system` document with defaults,
 * replacing untouched legacy placeholders with real `STORE_CONFIG` values.
 */
export function mergeSystemSettings(raw?: Partial<SystemSettings> | null): SystemSettings {
  const b = raw?.business;
  const o = raw?.orders;
  const d = raw?.delivery;
  const n = raw?.notifications;
  const s = raw?.security;

  const rawName = typeof b?.storeName === 'string' ? b.storeName.trim() : '';
  const rawAddress = typeof b?.storeAddress === 'string' ? b.storeAddress.trim() : '';
  const rawPhone = typeof b?.contactNumber === 'string' ? b.contactNumber.trim() : '';
  const rawEmail = typeof b?.contactEmail === 'string' ? b.contactEmail.trim() : '';
  const rawHours = typeof b?.openingHours === 'string' ? b.openingHours.trim() : '';

  const parsedLat = toFiniteNumber(b?.storeLat);
  const parsedLng = toFiniteNumber(b?.storeLng);
  const addrLower = rawAddress.toLowerCase();
  const isUntouchedLegacySoolagiriDoc =
    rawAddress === LEGACY_SOOLAGIRI_ADDRESS &&
    (parsedLat === null || (Math.abs(parsedLat - 12.6695) < 0.0005 && Math.abs((parsedLng ?? 0) - 78.0215) < 0.0005));
  const isLegacySoolagiriFallback =
    parsedLat !== null &&
    parsedLng !== null &&
    Math.abs(parsedLat - 12.6695) < 0.0005 &&
    Math.abs(parsedLng - 78.0215) < 0.0005 &&
    !addrLower.includes('chinnabatakanapalli') &&
    !addrLower.includes('635119');

  const validLat =
    !isLegacySoolagiriFallback &&
    !isUntouchedLegacySoolagiriDoc &&
    parsedLat !== null &&
    parsedLat !== 0 &&
    parsedLat >= -90 &&
    parsedLat <= 90
      ? parsedLat
      : STORE_CONFIG.lat;
  const validLng =
    !isLegacySoolagiriFallback &&
    !isUntouchedLegacySoolagiriDoc &&
    parsedLng !== null &&
    parsedLng !== 0 &&
    parsedLng >= -180 &&
    parsedLng <= 180
      ? parsedLng
      : STORE_CONFIG.lng;

  const parsedMinOrder = toFiniteNumber(o?.minOrderAmount);
  const parsedDeliveryFee = toFiniteNumber(o?.deliveryFee);
  const parsedFreeThreshold = toFiniteNumber(o?.freeDeliveryThreshold);
  const parsedRadius = toFiniteNumber(d?.maxRadiusKm);

  return {
    business: {
      storeName:
        !rawName || (rawName === 'Kari King' && (!rawAddress || rawAddress === LEGACY_PLACEHOLDER_ADDRESS || isUntouchedLegacySoolagiriDoc))
          ? DEFAULT_SYSTEM_SETTINGS.business.storeName
          : rawName,
      storeAddress:
        !rawAddress || rawAddress === LEGACY_PLACEHOLDER_ADDRESS || isUntouchedLegacySoolagiriDoc
          ? DEFAULT_SYSTEM_SETTINGS.business.storeAddress
          : rawAddress,
      contactNumber:
        !rawPhone || rawPhone === LEGACY_PLACEHOLDER_PHONE
          ? DEFAULT_SYSTEM_SETTINGS.business.contactNumber
          : rawPhone,
      contactEmail:
        !rawEmail || rawEmail === LEGACY_PLACEHOLDER_EMAIL
          ? DEFAULT_SYSTEM_SETTINGS.business.contactEmail
          : rawEmail,
      openingHours: rawHours || DEFAULT_SYSTEM_SETTINGS.business.openingHours,
      storeLat: validLat,
      storeLng: validLng,
      gst: typeof b?.gst === 'string' ? b.gst.trim() : STORE_CONFIG.gst,
    },
    orders: {
      minOrderAmount:
        parsedMinOrder !== null
          ? Math.max(0, parsedMinOrder)
          : DEFAULT_SYSTEM_SETTINGS.orders.minOrderAmount,
      deliveryFee:
        parsedDeliveryFee !== null
          ? Math.max(0, parsedDeliveryFee)
          : DEFAULT_SYSTEM_SETTINGS.orders.deliveryFee,
      freeDeliveryThreshold:
        parsedFreeThreshold !== null
          ? Math.max(0, parsedFreeThreshold)
          : DEFAULT_SYSTEM_SETTINGS.orders.freeDeliveryThreshold,
    },
    delivery: {
      enabled: typeof d?.enabled === 'boolean' ? d.enabled : DEFAULT_SYSTEM_SETTINGS.delivery.enabled,
      maxRadiusKm:
        parsedRadius !== null && parsedRadius > 0
          ? Math.max(0.5, parsedRadius)
          : DEFAULT_SYSTEM_SETTINGS.delivery.maxRadiusKm,
      autoAssign:
        typeof d?.autoAssign === 'boolean' ? d.autoAssign : DEFAULT_SYSTEM_SETTINGS.delivery.autoAssign,
    },
    notifications: {
      newOrderAlerts:
        typeof n?.newOrderAlerts === 'boolean'
          ? n.newOrderAlerts
          : DEFAULT_SYSTEM_SETTINGS.notifications.newOrderAlerts,
      deliveryUpdates:
        typeof n?.deliveryUpdates === 'boolean'
          ? n.deliveryUpdates
          : DEFAULT_SYSTEM_SETTINGS.notifications.deliveryUpdates,
      kycRequests:
        typeof n?.kycRequests === 'boolean'
          ? n.kycRequests
          : DEFAULT_SYSTEM_SETTINGS.notifications.kycRequests,
    },
    security: {
      requireOtp:
        typeof s?.requireOtp === 'boolean'
          ? s.requireOtp
          : DEFAULT_SYSTEM_SETTINGS.security.requireOtp,
    },
    updatedAt: raw?.updatedAt || DEFAULT_SYSTEM_SETTINGS.updatedAt,
  };
}

/**
 * Convert merged SystemSettings into a StoreLocation object for Haversine calculations.
 */
export function buildPrimaryStoreLocation(
  settings: SystemSettings,
  rawDoc?: Partial<SystemSettings> | null
): StoreLocation {
  const rawLat = toFiniteNumber(rawDoc?.business?.storeLat);
  const rawLng = toFiniteNumber(rawDoc?.business?.storeLng);
  const rawAddr = typeof rawDoc?.business?.storeAddress === 'string' ? rawDoc.business.storeAddress.trim().toLowerCase() : '';
  const isUntouchedLegacySoolagiriDoc =
    rawAddr === LEGACY_SOOLAGIRI_ADDRESS.toLowerCase() &&
    (rawLat === null || (Math.abs(rawLat - 12.6695) < 0.0005 && Math.abs((rawLng ?? 0) - 78.0215) < 0.0005));
  const isLegacySoolagiriFallback =
    rawLat !== null &&
    rawLng !== null &&
    Math.abs(rawLat - 12.6695) < 0.0005 &&
    Math.abs(rawLng - 78.0215) < 0.0005 &&
    !rawAddr.includes('chinnabatakanapalli') &&
    !rawAddr.includes('635119');
  const hasConfiguredCoordinates =
    !isLegacySoolagiriFallback &&
    !isUntouchedLegacySoolagiriDoc &&
    rawLat !== null &&
    rawLat !== 0 &&
    rawLng !== null &&
    rawLng !== 0;

  return {
    id: STORE_CONFIG.id,
    name: settings.business.storeName || STORE_CONFIG.name,
    address: settings.business.storeAddress || DEFAULT_STORE_FULL_ADDRESS,
    phone: settings.business.contactNumber || STORE_CONFIG.phone,
    email: settings.business.contactEmail || STORE_CONFIG.email,
    lat: settings.business.storeLat ?? STORE_CONFIG.lat,
    lng: settings.business.storeLng ?? STORE_CONFIG.lng,
    maxRadiusKm: settings.delivery.maxRadiusKm || STORE_CONFIG.defaultMaxRadiusKm,
    isActive: true,
    hasConfiguredCoordinates,
  };
}

export interface DynamicStoreProfile {
  storeName: string;
  tagline: string;
  storeAddress: string;
  phone: string;
  email: string;
  website: string;
  gst: string;
  deliveryFee: number;
  freeDeliveryThreshold: number;
  minOrderAmount: number;
}

/**
 * Fetch the latest store profile & order settings from Firestore `settings/system`
 * (falling back cleanly to local cache or `STORE_CONFIG` if offline).
 * Used by PDF invoice & quotation generators.
 */
export async function getDynamicStoreProfile(): Promise<DynamicStoreProfile> {
  let raw: Partial<SystemSettings> | null = null;

  try {
    const snap = await getDoc(doc(db, 'settings', 'system'));
    if (snap.exists()) {
      raw = snap.data() as Partial<SystemSettings>;
      try {
        localStorage.setItem('kk_system_settings_cache', JSON.stringify(raw));
      } catch {
        /* ignore storage quota */
      }
    }
  } catch {
    // Offline fallback: read last cached settings if available
    try {
      const cached = localStorage.getItem('kk_system_settings_cache');
      if (cached) raw = JSON.parse(cached);
    } catch {
      /* ignore parse error */
    }
  }

  const merged = mergeSystemSettings(raw);
  return {
    storeName: merged.business.storeName,
    tagline: STORE_CONFIG.tagline,
    storeAddress: merged.business.storeAddress,
    phone: merged.business.contactNumber,
    email: merged.business.contactEmail,
    website: STORE_CONFIG.website,
    gst: merged.business.gst || '',
    deliveryFee: merged.orders.deliveryFee,
    freeDeliveryThreshold: merged.orders.freeDeliveryThreshold,
    minOrderAmount: merged.orders.minOrderAmount,
  };
}
