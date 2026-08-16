/**
 * deliveryStorage.js
 * Frontend-only local storage manager for customer delivery profiles.
 *
 * FRONTEND-ONLY LOCALSTORAGE LIMITATION NOTE:
 * Customer delivery details are persisted locally in browser localStorage on the current device.
 * Saved addresses are available ONLY on the browser/device where they were saved.
 * They will NOT automatically sync to another phone, laptop, incognito session, or different browser.
 * This storage layer is abstracted cleanly so a future backend database (e.g., REST API / Firebase / Supabase)
 * can replace it seamlessly without rewriting the frontend form components.
 */

const STORAGE_KEY_PROFILES = 'bhokaali_delivery_profiles';
const STORAGE_KEY_LAST_PHONE = 'bhokaali_last_used_phone';

/**
 * Normalizes phone number string to a 10-digit key string.
 * @param {string} phone
 * @returns {string} Cleaned 10-digit number or digits string
 */
export function normalizePhoneNumber(phone) {
  if (!phone) return '';
  const digits = String(phone).replace(/\D/g, '');
  // Return last 10 digits if longer (e.g., +91 prefix)
  return digits.length > 10 ? digits.slice(-10) : digits;
}

/**
 * Retrieves all saved delivery profiles from localStorage.
 * @returns {Record<string, object>} Object map of phone number -> profile
 */
export function getAllProfiles() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_PROFILES);
    return raw ? JSON.parse(raw) : {};
  } catch (err) {
    console.error('Failed to parse delivery profiles from localStorage:', err);
    return {};
  }
}

/**
 * Fetches a saved delivery profile for a given phone number.
 * @param {string} phone
 * @returns {object|null} Saved profile object or null
 */
export function getSavedProfile(phone) {
  const normalizedPhone = normalizePhoneNumber(phone);
  if (!normalizedPhone || normalizedPhone.length < 10) return null;

  const profiles = getAllProfiles();
  return profiles[normalizedPhone] || null;
}

/**
 * Saves or updates a delivery profile for a phone number in localStorage.
 * @param {object} profileData
 */
export function saveDeliveryProfile(profileData) {
  if (!profileData || !profileData.phoneNumber) return;

  const normalizedPhone = normalizePhoneNumber(profileData.phoneNumber);
  if (!normalizedPhone || normalizedPhone.length < 10) return;

  try {
    const profiles = getAllProfiles();
    const existing = profiles[normalizedPhone] || {};

    profiles[normalizedPhone] = {
      ...existing,
      ...profileData,
      phoneNumber: normalizedPhone,
      updatedAt: new Date().toISOString(),
    };

    localStorage.setItem(STORAGE_KEY_PROFILES, JSON.stringify(profiles));
    localStorage.setItem(STORAGE_KEY_LAST_PHONE, normalizedPhone);
  } catch (err) {
    console.error('Failed to save delivery profile to localStorage:', err);
  }
}

/**
 * Gets the last used phone number on this device.
 * @returns {string|null}
 */
export function getLastUsedPhone() {
  try {
    return localStorage.getItem(STORAGE_KEY_LAST_PHONE) || null;
  } catch (err) {
    return null;
  }
}
