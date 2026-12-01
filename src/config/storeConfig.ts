/**
 * Centralized store configuration for Kari King.
 * Used as fallback when Firestore settings/system has not been configured yet.
 * Update coordinates or business details in Admin -> Settings -> Business Settings,
 * or edit defaults here for fresh deployments.
 */
export const STORE_CONFIG = {
  id: 'primary-store',
  name: 'THE KARIKING PREMIUM MEAT SHOP (Krishnagiri Town)',
  shortName: 'THE KARIKING PREMIUM MEAT SHOP',
  tagline: 'Premium Fresh Meat Delivery',
  address: 'Shop No 14, Adhiyamaan Nagar',
  area: 'Rayakottai Rd, Wahab Nagar, Kathujuganapalli',
  city: 'Krishnagiri',
  state: 'Tamil Nadu',
  pincode: '635002',
  phone: '+91 94427 35406 / 63808 86374',
  email: 'thekariking20@gmail.com',
  website: 'www.kariking.in',
  gst: '', // Add GST number when available, e.g. '33AABCK1234F1ZP'
  // Approximate coordinates for Shop No 14, Adhiyamaan Nagar, Rayakottai Rd, Wahab Nagar, Kathujuganapalli (Krishnagiri 635002).
  // Admin can fine-tune exact storefront coordinates anytime in Admin Settings via GPS or Radar Picker.
  lat: 12.5287,
  lng: 78.2055,
  defaultMaxRadiusKm: 15,
  defaultDeliveryFee: 40,
  defaultFreeDeliveryThreshold: 1000,
  defaultMinOrderAmount: 500,
} as const;
