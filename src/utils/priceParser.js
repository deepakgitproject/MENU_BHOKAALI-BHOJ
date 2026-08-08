/**
 * Parses a price string into numeric prices and portion options.
 * Examples:
 *   "₹140" -> { isMulti: false, defaultPrice: 140, options: [{ label: "Standard", price: 140, raw: "₹140" }] }
 *   "₹80 / ₹140" -> { isMulti: true, defaultPrice: 140, options: [{ label: "Half", price: 80, raw: "₹80" }, { label: "Full", price: 140, raw: "₹140" }] }
 *   "₹199 / ₹349 / ₹510" -> { isMulti: true, defaultPrice: 349, options: [{ label: "Half", price: 199, raw: "₹199" }, { label: "Full", price: 349, raw: "₹349" }, { label: "Large", price: 510, raw: "₹510" }] }
 */
export function parsePrice(priceStr) {
  if (!priceStr || typeof priceStr !== 'string') {
    return {
      isMulti: false,
      defaultPrice: 0,
      options: [{ label: 'Standard', price: 0, raw: '₹0' }],
    };
  }

  const parts = priceStr.split('/').map((p) => p.trim());
  const options = parts.map((part, index) => {
    const numeric = parseInt(part.replace(/[^\d]/g, ''), 10) || 0;
    let label = 'Standard';
    if (parts.length === 2) {
      label = index === 0 ? 'Half' : 'Full';
    } else if (parts.length === 3) {
      label = index === 0 ? 'Small' : index === 1 ? 'Medium' : 'Large';
    } else if (parts.length > 3) {
      label = `Option ${index + 1}`;
    }

    return {
      label,
      price: numeric,
      raw: part,
    };
  });

  const isMulti = options.length > 1;
  const defaultOption = options[options.length - 1] || options[0];

  return {
    isMulti,
    options,
    defaultPrice: defaultOption.price,
    defaultLabel: defaultOption.label,
  };
}
