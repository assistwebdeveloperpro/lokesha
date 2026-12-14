export type EmiBreakdown = {
  emi: number;
  totalInterest: number;
  totalPayable: number;
};

export function calculateEmi(principal: number, annualRate: number, years: number): EmiBreakdown {
  const months = years * 12;
  const monthlyRate = annualRate / 12 / 100;

  if (principal <= 0 || months <= 0) return { emi: 0, totalInterest: 0, totalPayable: 0 };

  const emi =
    monthlyRate === 0
      ? principal / months
      : (principal * monthlyRate * (1 + monthlyRate) ** months) /
        ((1 + monthlyRate) ** months - 1);

  const totalPayable = emi * months;
  return { emi, totalInterest: totalPayable - principal, totalPayable };
}

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function formatInr(value: number): string {
  return inrFormatter.format(Math.round(value));
}
