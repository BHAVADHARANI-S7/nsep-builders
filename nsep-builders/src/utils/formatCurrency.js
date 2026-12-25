// Formats a number as Indian Rupees with lakh/crore grouping, e.g. 3300000 -> ₹33,00,000
export function formatINR(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}

export function formatNumber(value) {
  return new Intl.NumberFormat('en-IN').format(value);
}
