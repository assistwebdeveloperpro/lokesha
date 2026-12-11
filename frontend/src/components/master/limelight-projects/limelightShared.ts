import type { DropdownOption } from "@/components/shared/CustomDropdown";
import { formatBudgetOption } from "@/components/landing/property-search/search-filter-bar/budgetOptions";
import type { LimelightProjectSummary, LimelightSearchQuery } from "@/services/master/adminLimelightProjects.service";

export const LIMELIGHT_SEARCH_PAGE_SIZE = 12;
export const ADMIN_LOGIN_PATH = "/backend/login";

const LAC = 100_000;
const ALL = "all";

export type LimelightFilters = {
  keyword: string;
  city: string;
  locality: string;
  builder: string;
  propertyType: string;
  bhk: string;
  priceMin: string;
  priceMax: string;
  possessionStatus: string;
  listedBy: string;
  launchPeriod: string;
};

export const DEFAULT_LIMELIGHT_FILTERS: LimelightFilters = {
  keyword: "",
  city: "",
  locality: "",
  builder: "",
  propertyType: ALL,
  bhk: ALL,
  priceMin: "",
  priceMax: "",
  possessionStatus: ALL,
  listedBy: ALL,
  launchPeriod: ALL,
};

export const PROPERTY_TYPE_OPTIONS: DropdownOption[] = [
  { value: ALL, label: "All" },
  { value: "residential", label: "Residential" },
  { value: "commercial", label: "Commercial" },
];

export const BHK_OPTIONS: DropdownOption[] = [
  { value: ALL, label: "All" },
  ...[1, 2, 3, 4, 5, 6].map((bhk) => ({ value: String(bhk), label: `${bhk} BHK` })),
];

export const POSSESSION_OPTIONS: DropdownOption[] = [
  { value: ALL, label: "All" },
  { value: "pre-launch", label: "Pre Launch" },
  { value: "under-construction", label: "Under Construction" },
  { value: "ready-to-move", label: "Ready to Move" },
];

export const LISTED_BY_OPTIONS: DropdownOption[] = [
  { value: ALL, label: "All" },
  { value: "builder", label: "Builder" },
  { value: "lokesha_staff", label: "Lokesha Staff" },
];

export const BUILDER_STAFF_ADMIN_LISTED_BY_OPTIONS: DropdownOption[] = [
  ...LISTED_BY_OPTIONS,
  { value: "admin", label: "Admin" },
];

export const PG_LISTED_BY_OPTIONS: DropdownOption[] = [
  { value: ALL, label: "All" },
  { value: "buyer_owner_tenant", label: "Owner" },
  { value: "agent", label: "Agent" },
  { value: "lokesha_staff", label: "Lokesha Staff" },
  { value: "admin", label: "Admin" },
];

export const ALL_ROLES_LISTED_BY_OPTIONS: DropdownOption[] = [
  { value: ALL, label: "All" },
  { value: "buyer_owner_tenant", label: "Owner" },
  { value: "agent", label: "Agent" },
  { value: "builder", label: "Builder" },
  { value: "lokesha_staff", label: "Lokesha Staff" },
];

export const LAUNCH_PERIOD_OPTIONS: DropdownOption[] = [
  { value: ALL, label: "Any time" },
  { value: "1-month", label: "Within 1 month" },
  { value: "3-months", label: "Within 3 months" },
  { value: "6-months", label: "Within 6 months" },
  { value: "9-months", label: "Within 9 months" },
  { value: "1-year", label: "Within a year" },
  { value: "over-1-year", label: "More than 1 year" },
];

const toRupees = (value: string, unit: number) =>
  value.trim() === "" ? undefined : String(Math.round(Number(value) * unit));
const emptyToUndefined = (value: string) => (value.trim() === "" ? undefined : value.trim());
const allToUndefined = (value: string) => (value === ALL ? undefined : value);

// The price inputs are typed in lakhs unless the section says otherwise
export function toSearchQuery(filters: LimelightFilters, page: number, priceUnit = LAC): LimelightSearchQuery {
  return {
    page,
    limit: LIMELIGHT_SEARCH_PAGE_SIZE,
    keyword: emptyToUndefined(filters.keyword),
    city: emptyToUndefined(filters.city),
    locality: emptyToUndefined(filters.locality),
    builder: emptyToUndefined(filters.builder),
    propertyType: allToUndefined(filters.propertyType),
    bhk: allToUndefined(filters.bhk),
    priceMin: toRupees(filters.priceMin, priceUnit),
    priceMax: toRupees(filters.priceMax, priceUnit),
    possessionStatus: allToUndefined(filters.possessionStatus),
    listedBy: allToUndefined(filters.listedBy),
    launchPeriod: allToUndefined(filters.launchPeriod),
  };
}

export function formatProjectLocation({ locality, city }: LimelightProjectSummary): string {
  return [locality, city].filter(Boolean).join(", ") || "Location not available";
}

export function formatProjectPrice({ priceMin, priceMax }: LimelightProjectSummary): string {
  if (priceMin === null) return "Price on request";
  if (priceMax !== null && priceMax !== priceMin) {
    return `${formatBudgetOption(priceMin, false)} - ${formatBudgetOption(priceMax, false)}`;
  }
  return formatBudgetOption(priceMin, false);
}

export function pluralizeProjects(count: number, noun = "project"): string {
  return `${count} ${count === 1 ? noun : `${noun}s`}`;
}

export function moveItem<T>(items: T[], from: number, to: number): T[] {
  if (from === to || from < 0 || to < 0 || from >= items.length || to >= items.length) return items;

  const next = [...items];
  const [moved] = next.splice(from, 1);
  next.splice(to, 0, moved);
  return next;
}
