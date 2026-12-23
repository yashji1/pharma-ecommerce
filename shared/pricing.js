// Shared by the browser (to show totals) and the server (which is authoritative).
// All amounts are integer paise to avoid floating-point rounding.
export const FREE_SHIPPING_THRESHOLD_PAISE = 50000;
export const SHIPPING_FEE_PAISE = 5000;
export const MAX_QUANTITY_PER_ITEM = 50;

export function rupeesToPaise(rupees) {
  return Math.round(rupees * 100);
}

export function calcShippingPaise(subtotalPaise) {
  if (subtotalPaise === 0) return 0;
  return subtotalPaise >= FREE_SHIPPING_THRESHOLD_PAISE ? 0 : SHIPPING_FEE_PAISE;
}

export function formatPaise(paise) {
  const rupees = paise / 100;
  return `₹${rupees.toLocaleString("en-IN", {
    minimumFractionDigits: Number.isInteger(rupees) ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}
