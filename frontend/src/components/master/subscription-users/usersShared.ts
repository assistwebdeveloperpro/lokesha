import { formatRupees } from "@/lib/currency";
import { formatDate, plural } from "@/components/user/dashboard/subscription/subscriptionShared";
import type { AdminAction, AdminUserRow, AdminUsersQuery } from "@/services/master/adminSubscription.service";

export const USERS_PAGE_SIZE = 10;

export type UserFilters = {
  search: string;
  package: "all" | "free" | "standard";
  status: "all" | "active" | "expired" | "cancelled" | "refunded";
};

export const DEFAULT_USER_FILTERS: UserFilters = { search: "", package: "all", status: "all" };

export const PACKAGE_FILTER_OPTIONS = [
  { value: "all", label: "All packages" },
  { value: "free", label: "Free" },
  { value: "standard", label: "Standard" },
];

export const STATUS_FILTER_OPTIONS = [
  { value: "all", label: "All statuses" },
  { value: "active", label: "Active" },
  { value: "expired", label: "Expired" },
  { value: "cancelled", label: "Cancelled" },
  { value: "refunded", label: "Refunded" },
];


export const USER_GRID_CLASS = "grid grid-cols-[1.5fr_1fr_1fr_1.4fr_0.9fr_0.9fr_0.7fr_0.7fr] items-center gap-4";
export const USER_TABLE_MIN_WIDTH_CLASS = "min-w-[1120px]";
export const USER_TABLE_COLUMNS = ["User", "Package", "Extra listings", "Validity", "Paid", "Payment", "Status", ""] as const;

export const toUsersQuery = (filters: UserFilters, page: number): AdminUsersQuery => ({
  page,
  limit: USERS_PAGE_SIZE,
  search: filters.search || undefined,
  package: filters.package === "all" ? undefined : filters.package,
  status: filters.status === "all" ? undefined : filters.status,
});

export const isFiltered = (filters: UserFilters) =>
  (Object.keys(DEFAULT_USER_FILTERS) as (keyof UserFilters)[]).some((key) => filters[key] !== DEFAULT_USER_FILTERS[key]);

export const getInitials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("") || "?";

export const PACKAGE_LABELS: Record<AdminUserRow["package"], string> = { free: "Free", standard: "Standard" };

// A user is active while any of their subscriptions is still running
export const getUserStatus = (user: Pick<AdminUserRow, "hasActiveSubscription">) =>
  user.hasActiveSubscription
    ? { label: "Active", className: "bg-emerald-50 text-emerald-700 ring-emerald-200" }
    : { label: "No active plan", className: "bg-slate-100 text-slate-600 ring-slate-200" };

const asNumber = (value: unknown) => Number(value ?? 0);

// Reads the details an admin action was saved with and says what happened in one line
export function describeAction({ type, details }: Pick<AdminAction, "type" | "details">): { title: string; summary: string } {
  if (type === "grant") {
    return {
      title: "Listings granted",
      summary: `${plural(asNumber(details.additionalListings), "listing")} valid for ${plural(asNumber(details.durationMonths), "month")}`,
    };
  }

  if (type === "extend") {
    return {
      title: "Subscription extended",
      summary: `${plural(asNumber(details.months), "month")} added, now ends ${formatDate(String(details.expiresAt))}`,
    };
  }

  const creditNote = details.creditNoteNumber ? `, credit note ${String(details.creditNoteNumber)}` : "";
  return {
    title: "Order refunded",
    summary: `${formatRupees(asNumber(details.amount))} returned, ${plural(asNumber(details.coveredListings), "listing")} were covered${creditNote}`,
  };
}
