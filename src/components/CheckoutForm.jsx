import React, { useState } from 'react';
import {
  User, Phone, MapPin, FileText, ArrowLeft, ArrowRight,
  AlertCircle, LocateFixed, Loader2, CheckCircle2,
  Navigation, XCircle, Hash,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import {
  haversineDistance,
  reverseGeocode,
  getDistanceInfo,
  isPincodeServiceable,
  RESTAURANT_LAT,
  RESTAURANT_LNG,
  SERVICEABLE_PINCODES,
} from '../utils/distanceUtils';

// ─── GPS state machine stages ─────────────────────────────────────────────────
// 'idle' | 'fetching' | 'success' | 'error'

export default function CheckoutForm({ onBack, onContinue }) {
  const { customer, updateCustomerDetails, totalAmount } = useCart();

  const [formData, setFormData] = useState({
    name: customer.name || '',
    phone: customer.phone || '',
    address: customer.address || '',
    pincode: customer.pincode || '',
    instructions: customer.instructions || '',
    coords: customer.coords || null,
    locationMode: customer.locationMode || 'none',
    distanceKm: customer.distanceKm || null,
    distanceCharge: customer.distanceCharge || 0,
    mapsLink: customer.mapsLink || null,
    outOfRange: false,
  });

  const [errors, setErrors] = useState({});
  const [gpsState, setGpsState] = useState('idle'); // 'idle' | 'fetching' | 'success' | 'error'
  const [gpsError, setGpsError] = useState('');

  // ─── Distance badge helper ───────────────────────────────────────────────────
  const getDistanceBadge = () => {
    if (formData.locationMode !== 'gps' || formData.distanceKm === null) return null;
    const info = getDistanceInfo(formData.distanceKm);
    if (!info.allowed) {
      return { color: 'rose', icon: <XCircle className="w-3.5 h-3.5" />, text: `${formData.distanceKm.toFixed(1)} km — Out of delivery range` };
    }
    if (info.distanceCharge > 0) {
      return { color: 'amber', icon: <Navigation className="w-3.5 h-3.5" />, text: `${formData.distanceKm.toFixed(1)} km — +₹${info.distanceCharge} distance charge` };
    }
    return { color: 'emerald', icon: <CheckCircle2 className="w-3.5 h-3.5" />, text: `${formData.distanceKm.toFixed(1)} km — No extra charge` };
  };

  // ─── GPS fetch handler ───────────────────────────────────────────────────────
  const handleFetchLocation = () => {
    if (!navigator.geolocation) {
      setGpsError('Your browser does not support GPS location. Please enter your address manually.');
      setGpsState('error');
      return;
    }

    setGpsState('fetching');
    setGpsError('');

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude: lat, longitude: lng } = position.coords;
        const distKm = haversineDistance(lat, lng, RESTAURANT_LAT, RESTAURANT_LNG);
        const distInfo = getDistanceInfo(distKm);
        const mapsLink = `https://maps.google.com/?q=${lat},${lng}`;

        // Try reverse geocoding
        let resolvedAddress = formData.address;
        let resolvedPincode = formData.pincode;
        try {
          const url = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json&addressdetails=1`;
          const res = await fetch(url, { headers: { 'Accept-Language': 'en' } });
          if (res.ok) {
            const data = await res.json();
            const addr = data.address || {};
            const parts = [
              addr.house_number,
              addr.road,
              addr.neighbourhood || addr.suburb,
              addr.city || addr.town || addr.village,
              addr.state_district,
              addr.state,
            ].filter(Boolean);
            resolvedAddress = parts.join(', ') || data.display_name || '';
            resolvedPincode = addr.postcode || resolvedPincode;
          }
        } catch (e) {
          // Geocoding failed silently — address stays as-is
        }

        setFormData((prev) => ({
          ...prev,
          address: resolvedAddress,
          pincode: resolvedPincode,
          coords: { lat, lng },
          locationMode: 'gps',
          distanceKm: distKm,
          distanceCharge: distInfo.distanceCharge,
          mapsLink,
          outOfRange: !distInfo.allowed,
        }));

        // Clear address/pincode errors if they had any
        setErrors((prev) => ({ ...prev, address: null, pincode: null }));
        setGpsState('success');
      },
      (err) => {
        let msg = 'Unable to get your location. ';
        if (err.code === 1) msg += 'Location access was denied. Please allow location access or enter your address manually below.';
        else if (err.code === 2) msg += 'Location is unavailable. Please enter your address manually below.';
        else msg += 'Request timed out. Please enter your address manually below.';
        setGpsError(msg);
        setGpsState('error');
      },
      { timeout: 12000, maximumAge: 60000, enableHighAccuracy: true }
    );
  };

  // ─── Form change handler ─────────────────────────────────────────────────────
  const handleChange = (field, value) => {
    setFormData((prev) => {
      const updated = { ...prev, [field]: value };
      // If address is being manually edited after GPS, switch to manual mode
      if (field === 'address' && prev.locationMode === 'gps') {
        updated.locationMode = 'manual';
        updated.coords = null;
        updated.distanceKm = null;
        updated.distanceCharge = 0;
        updated.mapsLink = null;
        updated.outOfRange = false;
      }
      return updated;
    });
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  // ─── Validation ──────────────────────────────────────────────────────────────
  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your name.';
    }

    const cleanPhone = formData.phone.replace(/[\s\-\+\(\)]/g, '');
    if (!formData.phone.trim()) {
      newErrors.phone = 'Please enter your phone number.';
    } else if (!/^[6-9]\d{9}$/.test(cleanPhone) && cleanPhone.length !== 10) {
      newErrors.phone = 'Please enter a valid 10-digit mobile number.';
    }

    if (!formData.address.trim()) {
      newErrors.address = 'Please enter your delivery address.';
    }

    // Pincode: always mandatory
    if (!formData.pincode.trim()) {
      newErrors.pincode = 'Pincode is required.';
    } else if (!/^\d{6}$/.test(formData.pincode.trim())) {
      newErrors.pincode = 'Enter a valid 6-digit pincode.';
    } else if (!isPincodeServiceable(formData.pincode.trim())) {
      newErrors.pincode = `Sorry, we don't deliver to pincode ${formData.pincode.trim()}. We serve: ${SERVICEABLE_PINCODES.join(', ')} only.`;
    }

    // GPS out-of-range block
    if (formData.locationMode === 'gps' && formData.outOfRange) {
      newErrors.address = `Your location is ${formData.distanceKm?.toFixed(1)} km away. We only deliver within 5 km of our restaurant.`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ─── Submit ──────────────────────────────────────────────────────────────────
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      updateCustomerDetails({
        name: formData.name,
        phone: formData.phone,
        address: formData.address,
        pincode: formData.pincode,
        instructions: formData.instructions,
        coords: formData.coords,
        locationMode: formData.locationMode,
        distanceKm: formData.distanceKm,
        distanceCharge: formData.distanceCharge,
        mapsLink: formData.mapsLink,
      });
      onContinue();
    }
  };

  const distanceBadge = getDistanceBadge();

  // ─── Colour helpers ──────────────────────────────────────────────────────────
  const badgeClasses = {
    emerald: 'bg-emerald-50 border-emerald-300 text-emerald-800',
    amber: 'bg-amber-50 border-amber-300 text-amber-800',
    rose: 'bg-rose-50 border-rose-300 text-rose-700',
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-stone-900">

      {/* Step Header */}
      <div className="bg-orange-50 border border-orange-200/80 rounded-xl p-3.5 flex items-center justify-between">
        <div>
          <h3 className="font-bold font-serif text-base text-stone-900">
            Complete Your Order
          </h3>
          <p className="text-xs text-stone-600">
            Enter your details for fast delivery confirmation
          </p>
        </div>
        <div className="text-right">
          <span className="text-[10px] uppercase font-bold text-stone-400 block">Total</span>
          <span className="text-lg font-extrabold text-orange-700">₹{totalAmount}</span>
        </div>
      </div>

      {/* Full Name */}
      <div className="space-y-1">
        <label className="block text-xs font-bold text-stone-800 uppercase tracking-wider flex items-center gap-1.5">
          <User className="w-3.5 h-3.5 text-orange-700" />
          Full Name <span className="text-rose-600">*</span>
        </label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => handleChange('name', e.target.value)}
          placeholder="e.g. Deepak Kumar"
          className={`w-full px-3.5 py-2.5 rounded-xl border text-sm transition-all outline-none ${
            errors.name
              ? 'border-rose-500 bg-rose-50/30 focus:ring-2 focus:ring-rose-200'
              : 'border-stone-300 focus:border-orange-600 focus:ring-2 focus:ring-orange-100 bg-white'
          }`}
        />
        {errors.name && (
          <p className="text-xs text-rose-600 flex items-center gap-1 mt-1 font-medium">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errors.name}</span>
          </p>
        )}
      </div>

      {/* Phone Number */}
      <div className="space-y-1">
        <label className="block text-xs font-bold text-stone-800 uppercase tracking-wider flex items-center gap-1.5">
          <Phone className="w-3.5 h-3.5 text-orange-700" />
          Phone Number <span className="text-rose-600">*</span>
        </label>
        <input
          type="tel"
          value={formData.phone}
          onChange={(e) => handleChange('phone', e.target.value)}
          placeholder="e.g. 9876543210"
          className={`w-full px-3.5 py-2.5 rounded-xl border text-sm transition-all outline-none ${
            errors.phone
              ? 'border-rose-500 bg-rose-50/30 focus:ring-2 focus:ring-rose-200'
              : 'border-stone-300 focus:border-orange-600 focus:ring-2 focus:ring-orange-100 bg-white'
          }`}
        />
        {errors.phone && (
          <p className="text-xs text-rose-600 flex items-center gap-1 mt-1 font-medium">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errors.phone}</span>
          </p>
        )}
      </div>

      {/* ─── Delivery Address Block ─────────────────────────────────────────── */}
      <div className="space-y-2">
        <label className="block text-xs font-bold text-stone-800 uppercase tracking-wider flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-orange-700" />
          Delivery Address <span className="text-rose-600">*</span>
        </label>

        {/* GPS Fetch Button */}
        <button
          type="button"
          onClick={handleFetchLocation}
          disabled={gpsState === 'fetching'}
          className={`w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border-2 border-dashed text-sm font-bold transition-all active:scale-95 ${
            gpsState === 'fetching'
              ? 'border-orange-300 bg-orange-50 text-orange-400 cursor-not-allowed'
              : gpsState === 'success'
              ? 'border-emerald-400 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
              : 'border-orange-400 bg-orange-50 text-orange-700 hover:bg-orange-100 hover:border-orange-500'
          }`}
        >
          {gpsState === 'fetching' ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Fetching your location…</span>
            </>
          ) : gpsState === 'success' ? (
            <>
              <CheckCircle2 className="w-4 h-4" />
              <span>Location fetched! Tap again to refresh</span>
            </>
          ) : (
            <>
              <LocateFixed className="w-4 h-4" />
              <span>📍 Fetch My Current Location</span>
            </>
          )}
        </button>

        {/* GPS Error */}
        {gpsState === 'error' && gpsError && (
          <div className="bg-amber-50 border border-amber-300 rounded-xl px-3 py-2.5 text-xs text-amber-900 flex items-start gap-2">
            <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-600" />
            <span className="leading-snug">{gpsError}</span>
          </div>
        )}

        {/* Distance badge after GPS success */}
        {distanceBadge && (
          <div className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-semibold ${badgeClasses[distanceBadge.color]}`}>
            {distanceBadge.icon}
            <span>{distanceBadge.text}</span>
          </div>
        )}

        {/* Divider */}
        <div className="flex items-center gap-2 text-stone-400 text-[10px] uppercase tracking-wider font-semibold">
          <div className="flex-1 h-px bg-stone-200" />
          <span>or enter manually</span>
          <div className="flex-1 h-px bg-stone-200" />
        </div>

        {/* Address Textarea */}
        <textarea
          rows={3}
          value={formData.address}
          onChange={(e) => handleChange('address', e.target.value)}
          placeholder="House no., street, landmark, area, colony…"
          className={`w-full px-3.5 py-2.5 rounded-xl border text-sm transition-all outline-none resize-none ${
            errors.address
              ? 'border-rose-500 bg-rose-50/30 focus:ring-2 focus:ring-rose-200'
              : 'border-stone-300 focus:border-orange-600 focus:ring-2 focus:ring-orange-100 bg-white'
          }`}
        />
        {errors.address && (
          <p className="text-xs text-rose-600 flex items-center gap-1 mt-1 font-medium">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errors.address}</span>
          </p>
        )}

        {/* Pincode Field */}
        <div className="space-y-1">
          <label className="block text-xs font-bold text-stone-800 uppercase tracking-wider flex items-center gap-1.5">
            <Hash className="w-3.5 h-3.5 text-orange-700" />
            Pincode <span className="text-rose-600">*</span>
            <span className="text-stone-400 font-normal lowercase ml-1">(we serve: {SERVICEABLE_PINCODES.join(', ')})</span>
          </label>
          <input
            type="text"
            inputMode="numeric"
            maxLength={6}
            value={formData.pincode}
            onChange={(e) => handleChange('pincode', e.target.value.replace(/\D/g, ''))}
            placeholder="e.g. 201304"
            className={`w-full px-3.5 py-2.5 rounded-xl border text-sm transition-all outline-none font-mono tracking-widest ${
              errors.pincode
                ? 'border-rose-500 bg-rose-50/30 focus:ring-2 focus:ring-rose-200'
                : formData.pincode.length === 6 && isPincodeServiceable(formData.pincode)
                ? 'border-emerald-400 bg-emerald-50/40 focus:ring-2 focus:ring-emerald-100'
                : 'border-stone-300 focus:border-orange-600 focus:ring-2 focus:ring-orange-100 bg-white'
            }`}
          />
          {errors.pincode ? (
            <p className="text-xs text-rose-600 flex items-start gap-1 mt-1 font-medium">
              <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
              <span>{errors.pincode}</span>
            </p>
          ) : formData.pincode.length === 6 && isPincodeServiceable(formData.pincode) ? (
            <p className="text-xs text-emerald-700 flex items-center gap-1 mt-1 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span>Great! We deliver to this pincode.</span>
            </p>
          ) : null}
        </div>

        {/* Delivery zone info note */}
        <div className="bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-[11px] text-stone-500 leading-snug">
          🛵 We deliver within <strong className="text-stone-700">5 km</strong> of our restaurant.
          Orders beyond <strong className="text-stone-700">2 km</strong> carry a <strong className="text-orange-700">₹20 distance charge</strong>.
        </div>
      </div>

      {/* Special Instructions */}
      <div className="space-y-1">
        <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider flex items-center gap-1.5">
          <FileText className="w-3.5 h-3.5 text-stone-500" />
          Special Instructions <span className="text-stone-400 font-normal lowercase">(optional)</span>
        </label>
        <input
          type="text"
          value={formData.instructions}
          onChange={(e) => handleChange('instructions', e.target.value)}
          placeholder="e.g. Extra green chutney, make it less spicy"
          className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:border-orange-600 focus:ring-2 focus:ring-orange-100 bg-white text-sm outline-none transition-all"
        />
      </div>

      {/* Action Buttons */}
      <div className="pt-3 grid grid-cols-2 gap-3 border-t border-stone-200">
        <button
          type="button"
          onClick={onBack}
          className="w-full flex items-center justify-center gap-1.5 bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold py-3 px-4 rounded-xl text-xs sm:text-sm active:scale-95 transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Cart</span>
        </button>

        <button
          type="submit"
          disabled={formData.locationMode === 'gps' && formData.outOfRange}
          className={`w-full flex items-center justify-center gap-1.5 font-bold py-3 px-4 rounded-xl text-xs sm:text-sm shadow-md active:scale-95 transition-all ${
            formData.locationMode === 'gps' && formData.outOfRange
              ? 'bg-stone-300 text-stone-500 cursor-not-allowed shadow-none'
              : 'bg-orange-700 hover:bg-orange-800 text-white'
          }`}
        >
          <span>Continue</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </form>
  );
}
