/**
 * distanceUtils.js
 * Utility functions for location-based delivery eligibility and charges.
 *
 * Restaurant: Bhokaali Bhoj, Sector 49, Faridabad
 */

// ─── Restaurant Coordinates ───────────────────────────────────────────────────
export const RESTAURANT_LAT = 28.4908203;
export const RESTAURANT_LNG = 77.4127783;

// Google Maps link for the restaurant (used in WhatsApp message)
export const RESTAURANT_MAPS_LINK =
  'https://maps.google.com/?q=28.4908203,77.4127783';

// ─── Delivery Zone Config ─────────────────────────────────────────────────────
export const MAX_DELIVERY_KM = 5;          // Orders beyond this are rejected
export const DISTANCE_SURCHARGE_KM = 2;   // Beyond this, ₹20 extra charge
export const DISTANCE_CHARGE_AMOUNT = 20; // Extra charge in ₹

// ─── Serviceable Pincodes (manual-entry fallback) ─────────────────────────────
export const SERVICEABLE_PINCODES = ['201304', '201301'];

// ─── Haversine Distance Formula ───────────────────────────────────────────────
/**
 * Calculates the straight-line distance between two lat/lng points in kilometres.
 * @param {number} lat1
 * @param {number} lng1
 * @param {number} lat2
 * @param {number} lng2
 * @returns {number} Distance in km
 */
export function haversineDistance(lat1, lng1, lat2, lng2) {
  const R = 6371; // Earth's radius in km
  const toRad = (deg) => (deg * Math.PI) / 180;

  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// ─── Distance Charge Calculator ───────────────────────────────────────────────
/**
 * Given a distance in km from restaurant, returns delivery eligibility & charge.
 * @param {number} distanceKm
 * @returns {{ allowed: boolean, distanceCharge: number, label: string, reason: string }}
 */
export function getDistanceInfo(distanceKm) {
  if (distanceKm > MAX_DELIVERY_KM) {
    return {
      allowed: false,
      distanceCharge: 0,
      label: 'out_of_range',
      reason: `Sorry, we only deliver within ${MAX_DELIVERY_KM} km of our restaurant. Your location is ${distanceKm.toFixed(1)} km away.`,
    };
  }

  if (distanceKm > DISTANCE_SURCHARGE_KM) {
    return {
      allowed: true,
      distanceCharge: DISTANCE_CHARGE_AMOUNT,
      label: 'surcharge',
      reason: `Your location is ${distanceKm.toFixed(1)} km away — a distance charge of ₹${DISTANCE_CHARGE_AMOUNT} applies.`,
    };
  }

  return {
    allowed: true,
    distanceCharge: 0,
    label: 'free_range',
    reason: `Great! You're within ${distanceKm.toFixed(1)} km — no extra distance charge.`,
  };
}

// ─── Pincode Checker ──────────────────────────────────────────────────────────
/**
 * Returns true if the given pincode is in the serviceable list.
 * @param {string} pincode
 * @returns {boolean}
 */
export function isPincodeServiceable(pincode) {
  return SERVICEABLE_PINCODES.includes(String(pincode).trim());
}

// ─── Reverse Geocode via Nominatim (free, no API key) ─────────────────────────
/**
 * Fetches a human-readable address string from coordinates using Nominatim.
 * @param {number} lat
 * @param {number} lng
 * @returns {Promise<string>} Formatted address string
 */
export async function reverseGeocode(lat, lng) {
  const url = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json&addressdetails=1`;

  const response = await fetch(url, {
    headers: {
      // Nominatim requires a User-Agent
      'Accept-Language': 'en',
    },
  });

  if (!response.ok) {
    throw new Error('Reverse geocoding failed');
  }

  const data = await response.json();

  // Build a clean address string from the components
  const addr = data.address || {};
  const parts = [
    addr.house_number,
    addr.road,
    addr.neighbourhood || addr.suburb,
    addr.city || addr.town || addr.village,
    addr.state_district,
    addr.state,
    addr.postcode,
  ].filter(Boolean);

  return parts.join(', ') || data.display_name || '';
}
