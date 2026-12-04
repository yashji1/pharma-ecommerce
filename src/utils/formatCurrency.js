export function formatCompactINR(value) {
  if (value >= 100000) {
    return `₹${(value / 100000).toFixed(1).replace(/\.0$/, "")}L`;
  }
  if (value >= 1000) {
    return `₹${(value / 1000).toFixed(1).replace(/\.0$/, "")}K`;
  }
  return `₹${value}`;
}

export function formatFullINR(value) {
  return `₹${value.toLocaleString("en-IN")}`;
}
