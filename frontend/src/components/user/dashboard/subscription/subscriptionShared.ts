import { formatRupees } from "@/lib/currency";
import type {
  OrderStatus,
  PurchasablePackage,
  UserSubscription,
} from "@/services/shared/userSubscription.service";

export const SUBSCRIPTION_PAGE_SIZE = 8;

type OrderQuantity = { additionalListings: number; durationMonths: number };

export type PriceBreakdown = { subtotalAmount: number; gstAmount: number; totalAmount: number };

export function calculatePreview(pkg: PurchasablePackage, additionalListings: number, durationMonths: number): PriceBreakdown {
  const subtotalAmount = additionalListings * durationMonths * pkg.basePrice;
  const gstAmount = Math.round((subtotalAmount * pkg.gstPercent) / 100);
  return { subtotalAmount, gstAmount, totalAmount: subtotalAmount + gstAmount };
}

export const clampQuantity = (value: number, min: number, max: number) =>
  Number.isFinite(value) ? Math.min(max, Math.max(min, Math.trunc(value))) : min;

export const getListingChoices = (pkg: PurchasablePackage) => ({
  min: pkg.minAdditionalListings,
  max: pkg.maxAdditionalListings,
});

export const getMonthChoices = (pkg: PurchasablePackage) => ({
  min: pkg.minDurationMonths,
  max: pkg.maxDurationMonths,
});

export const plural = (count: number, singular: string, pluralForm = `${singular}s`) =>
  `${count} ${count === 1 ? singular : pluralForm}`;

export const getPayLabel =(phase: "idle" | "quoting" | "paying" | "verifying", totalAmount: number) => {
  if (phase === "verifying") return "Confirming payment...";
  if (phase === "paying") return "Opening payment...";
  return `Pay ${formatRupees(totalAmount)}`;
};

export const describeOrderQuantity = ({ additionalListings, durationMonths }: OrderQuantity) =>
  `${plural(additionalListings, "listing")} · ${plural(durationMonths, "month")}`;

export function formatDate(value: string): string {
  return new Date(value).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}

export function formatDateTime(value: string): string {
  return new Date(value).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
  });
}

export function formatDateTimeWithSeconds(value: string): string {
  return new Date(value).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    timeZone: "Asia/Kolkata",
  });
}

export function formatDaysLeft(days: number | null): string {
  if (days === null) return "No end date";
  if (days === 0) return "Ends today";
  return `${plural(days, "day")} left`;
}

type Tone = { label: string; className: string };

export const ORDER_STATUS_TONES: Record<OrderStatus, Tone> = {
  paid: { label: "Paid", className: "bg-emerald-50 text-emerald-700 ring-emerald-200" },
  pending: { label: "Pending", className: "bg-amber-50 text-amber-700 ring-amber-200" },
  created: { label: "Not paid", className: "bg-slate-100 text-slate-600 ring-slate-200" },
  failed: { label: "Failed", className: "bg-red-50 text-red-700 ring-red-200" },
  cancelled: { label: "Cancelled", className: "bg-slate-100 text-slate-600 ring-slate-200" },
  refunded: { label: "Refunded", className: "bg-sky-50 text-sky-700 ring-sky-200" },
};

export const SUBSCRIPTION_STATUS_TONES: Record<UserSubscription["status"], Tone> = {
  active: { label: "Active", className: "bg-emerald-50 text-emerald-700 ring-emerald-200" },
  expired: { label: "Expired", className: "bg-amber-50 text-amber-700 ring-amber-200" },
  cancelled: { label: "Cancelled", className: "bg-slate-100 text-slate-600 ring-slate-200" },
  refunded: { label: "Refunded", className: "bg-sky-50 text-sky-700 ring-sky-200" },
};

export const SOURCE_LABELS: Record<UserSubscription["source"], string> = {
  purchase: "Purchased online",
  admin_grant: "Added by Lokesha",
};

export const isValidGstin = (value: string) => /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(value);

export const getInvoiceFileName = (invoiceNumber: string) => `Invoice-${invoiceNumber.replaceAll("/", "-")}.pdf`;
