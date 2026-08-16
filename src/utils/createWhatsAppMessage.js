import { calculateSubtotal, calculateCartTotals } from './calculateCartTotal';
import { RESTAURANT_MAPS_LINK } from './distanceUtils';

/**
 * Generates the WhatsApp order message formatted exactly according to requirements.
 *
 * @param {Array}  cart     - Array of cart items
 * @param {Object} customer - Customer details
 * @returns {string} Unencoded formatted text string
 */
export function createWhatsAppMessage(cart, customer) {
  const distanceCharge = customer.distanceCharge || 0;
  const { subtotal, deliveryFee, totalAmount, isFreeDelivery } = calculateCartTotals(cart, distanceCharge);

  // ── Items list ────────────────────────────────────────────────────────────
  const itemsList = cart
    .map((item) => {
      const itemSubtotal = calculateSubtotal(item);
      const variantSuffix =
        item.variantLabel && item.variantLabel !== 'Standard'
          ? ` (${item.variantLabel})`
          : '';
      return `${item.quantity} × ${item.name}${variantSuffix} — ₹${itemSubtotal}`;
    })
    .join('\n');

  // ── Totals block ──────────────────────────────────────────────────────────
  let totalsBlock = `Subtotal: ₹${subtotal}`;
  if (!isFreeDelivery && deliveryFee > 0) {
    totalsBlock += `\nDelivery Charge: ₹${deliveryFee}`;
  } else {
    totalsBlock += `\nDelivery: FREE`;
  }
  if (distanceCharge > 0) {
    totalsBlock += `\nDistance Charge: ₹${distanceCharge}`;
  }
  totalsBlock += `\n*Total: ₹${totalAmount}*`;

  // ── Address block ─────────────────────────────────────────────────────────
  const pincodeLine = customer.pincode ? `\nPincode: ${customer.pincode}` : '';
  const addressBlock = `${customer.address || ''}${pincodeLine}`;

  // ── Location line (Google Maps link when GPS was used) ────────────────────
  let locationLine = '';
  if (customer.locationMode === 'gps' && customer.mapsLink) {
    const distKm = customer.distanceKm ? ` (${customer.distanceKm.toFixed(1)} km from restaurant)` : '';
    locationLine = `\n📍 My Location${distKm}: ${customer.mapsLink}`;
  }

  // ── Restaurant direction note ─────────────────────────────────────────────
  const restaurantNote = `\n\n📌 Restaurant Location: ${RESTAURANT_MAPS_LINK}`;

  // ── Full message ──────────────────────────────────────────────────────────
  let message = `🍽️ *New Order — Bhokaali Bhoj*\n\n*Items Ordered:*\n${itemsList}\n\n*Billing:*\n${totalsBlock}\n\n*Customer Details:*\nName: ${customer.name || ''}\nPhone: ${customer.phone || ''}\nAddress: ${addressBlock}${locationLine}`;

  if (customer.instructions && customer.instructions.trim() !== '') {
    message += `\n\n💬 Special Instructions: ${customer.instructions.trim()}`;
  }

  message += restaurantNote;

  return message;
}

/**
 * Builds the full WhatsApp URL with encoded message.
 * Destination phone: 918130715553
 */
export function buildWhatsAppUrl(cart, customer) {
  const message = createWhatsAppMessage(cart, customer);
  const phoneNumber = '918130715553';
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}
