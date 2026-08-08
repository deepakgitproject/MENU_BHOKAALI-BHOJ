import { calculateSubtotal, calculateCartTotals } from './calculateCartTotal';

/**
 * Generates the WhatsApp order message formatted exactly according to requirements.
 * 
 * @param {Array} cart - Array of cart items
 * @param {Object} customer - Customer details { name, phone, address, instructions }
 * @returns {string} Unencoded formatted text string
 */
export function createWhatsAppMessage(cart, customer) {
  const { subtotal, deliveryFee, totalAmount, isFreeDelivery } = calculateCartTotals(cart);

  const itemsList = cart
    .map((item) => {
      const itemSubtotal = calculateSubtotal(item);
      const variantSuffix = item.variantLabel && item.variantLabel !== 'Standard' 
        ? ` (${item.variantLabel})` 
        : '';
      return `${item.quantity} × ${item.name}${variantSuffix} - ₹${itemSubtotal}`;
    })
    .join('\n');

  let totalsBlock = `Subtotal: ₹${subtotal}`;
  if (!isFreeDelivery && deliveryFee > 0) {
    totalsBlock += `\nDelivery Charge: ₹${deliveryFee}`;
  } else {
    totalsBlock += `\nDelivery: FREE`;
  }
  totalsBlock += `\nTotal: ₹${totalAmount}`;

  let message = `Hello Bhokaali Bhoj,\n\nI would like to order:\n\n${itemsList}\n\n${totalsBlock}\n\nName: ${customer.name || ''}\nPhone: ${customer.phone || ''}\nAddress: ${customer.address || ''}`;

  if (customer.instructions && customer.instructions.trim() !== '') {
    message += `\n\nSpecial Instructions: ${customer.instructions.trim()}`;
  }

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
