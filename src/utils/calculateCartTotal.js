export const MIN_FREE_DELIVERY_ORDER = 150;
export const STANDARD_DELIVERY_FEE = 30;

/**
 * Calculates subtotal for a single item in the cart.
 */
export function calculateSubtotal(item) {
  if (!item) return 0;
  const price = typeof item.price === 'number' ? item.price : (parseInt(item.price, 10) || 0);
  const qty = typeof item.quantity === 'number' ? item.quantity : 0;
  return price * qty;
}

/**
 * Calculates total item count, food subtotal, delivery fee, distance charge, and grand total
 * amount for the cart.
 *
 * @param {Array}  cart           - Array of cart items
 * @param {number} [distanceCharge=0] - Extra distance charge in ₹ (0 or 20 based on GPS distance)
 */
export function calculateCartTotals(cart, distanceCharge = 0) {
  if (!Array.isArray(cart) || cart.length === 0) {
    return {
      subtotal: 0,
      totalItems: 0,
      deliveryFee: 0,
      distanceCharge: 0,
      totalAmount: 0,
      minOrderValue: MIN_FREE_DELIVERY_ORDER,
      amountNeededForFreeDelivery: MIN_FREE_DELIVERY_ORDER,
      isFreeDelivery: false,
    };
  }

  const { subtotal, totalItems } = cart.reduce(
    (acc, item) => {
      const qty = typeof item.quantity === 'number' ? item.quantity : 0;
      const itemSubtotal = calculateSubtotal(item);
      return {
        totalItems: acc.totalItems + qty,
        subtotal: acc.subtotal + itemSubtotal,
      };
    },
    { subtotal: 0, totalItems: 0 }
  );

  const isFreeDelivery = subtotal >= MIN_FREE_DELIVERY_ORDER;
  const deliveryFee = subtotal > 0 && !isFreeDelivery ? STANDARD_DELIVERY_FEE : 0;
  const extraDistanceCharge = typeof distanceCharge === 'number' ? distanceCharge : 0;
  const totalAmount = subtotal + deliveryFee + extraDistanceCharge;
  const amountNeededForFreeDelivery = isFreeDelivery ? 0 : MIN_FREE_DELIVERY_ORDER - subtotal;

  return {
    subtotal,
    totalItems,
    deliveryFee,
    distanceCharge: extraDistanceCharge,
    totalAmount,
    minOrderValue: MIN_FREE_DELIVERY_ORDER,
    amountNeededForFreeDelivery,
    isFreeDelivery,
  };
}
