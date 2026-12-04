// Amounts are whole rupees end to end, so every screen formats them here
export function formatRupees(rupees: number | null | undefined): string {
  // A missing amount shows a dash instead of breaking the whole page
  if (rupees === null || rupees === undefined || !Number.isFinite(rupees)) return "—";

  return `₹${rupees.toLocaleString("en-IN", { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
}
