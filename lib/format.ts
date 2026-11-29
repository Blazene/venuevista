export function formatINR(n: number) {
  if (n >= 100000) {
    const lakh = n / 100000;
    return "₹" + (Number.isInteger(lakh) ? lakh : lakh.toFixed(1)) + "L";
  }
  return "₹" + n.toLocaleString("en-IN");
}
