import type { DropdownOption } from "@/components/shared/CustomDropdown";
import {
  CONSTRUCTION_STATUS_OPTIONS,
  PROPERTY_TYPES,
  SUB_TYPES_BY_PROPERTY_TYPE,
  type PropertySubTypeOption,
  type PropertyTypeId,
} from "@/components/shared/post-property/config/postPropertyForm.shared";

export const PROPERTY_REQUIREMENTS_PAGE_SIZE = 10;

export const REQUIREMENT_SEARCH_MIN_CHARS = 3;

export type PropertyRequirementFilters = {
  search: string;
  listingType: string;
  propertyType: string;
  subType: string;
  constructionStatus: string;
  city: string;
  locality: string;
  dateFrom: string;
  dateTo: string;
};

export const DEFAULT_REQUIREMENT_FILTERS: PropertyRequirementFilters = {
  search: "",
  listingType: "all",
  propertyType: "all",
  subType: "all",
  constructionStatus: "all",
  city: "",
  locality: "",
  dateFrom: "",
  dateTo: "",
};

const ALL_OPTION: DropdownOption = { value: "all", label: "All" };

export const REQUIREMENT_PROPERTY_TYPE_OPTIONS: DropdownOption[] = [
  ALL_OPTION,
  ...PROPERTY_TYPES.map(({ id, label }) => ({ value: id, label })),
];

const uniqueSubTypes = (options: PropertySubTypeOption[]): PropertySubTypeOption[] => [
  ...new Map(options.map((option) => [option.id, option])).values(),
];

const ALL_SUB_TYPES = uniqueSubTypes(Object.values(SUB_TYPES_BY_PROPERTY_TYPE).flat());

const SUB_TYPE_LABEL = new Map(ALL_SUB_TYPES.map(({ id, label }) => [id, label]));

// Sub types follow the chosen property type, and fall back to every sub type
export function getSubTypeOptions(propertyType: string): DropdownOption[] {
  const source = SUB_TYPES_BY_PROPERTY_TYPE[propertyType as PropertyTypeId] ?? ALL_SUB_TYPES;
  return [ALL_OPTION, ...source.map(({ id, label }) => ({ value: id, label }))];
}

const humanize = (value: string) => value.replace(/-/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());

export const getSubTypeLabel = (id: string): string => SUB_TYPE_LABEL.get(id) ?? humanize(id);

const PROPERTY_TYPE_LABEL = new Map<string, string>(PROPERTY_TYPES.map(({ id, label }) => [id, label]));

export const getPropertyTypeLabel = (id: string): string => PROPERTY_TYPE_LABEL.get(id) ?? humanize(id);

const CONSTRUCTION_STATUS_LABEL = new Map<string, string>(CONSTRUCTION_STATUS_OPTIONS.map(({ id, label }) => [id, label]));

export const REQUIREMENT_CONSTRUCTION_STATUS_OPTIONS: DropdownOption[] = [
  ALL_OPTION,
  ...CONSTRUCTION_STATUS_OPTIONS.map(({ id, label }) => ({ value: id, label })),
];

export const getConstructionStatusLabel =(id: string): string => CONSTRUCTION_STATUS_LABEL.get(id) ?? humanize(id);

// Shows "min - max", or a single side as "From" / "Up to", and null when neither is set
export function formatRange(min: number | null, max: number | null, format: (value: number) => string): string | null {
  if (min !== null && max !== null) return min === max ? format(min) : `${format(min)} - ${format(max)}`;
  if (min !== null) return `From ${format(min)}`;
  if (max !== null) return `Up to ${format(max)}`;
  return null;
}

const SUBMITTED_AS_LABEL: Record<string, string> = {
  buyer_owner_tenant: "Buyer / Owner / Tenant",
  agent: "Agent",
  builder: "Builder",
};

export const getSubmittedAsLabel = (id: string): string => SUBMITTED_AS_LABEL[id] ?? humanize(id);

export const formatBedrooms = (count: number): string => `${count} BHK`;

export const formatAreaValue = (value: number): string => `${value.toLocaleString("en-IN")} sq.ft.`;

export const REQUIREMENT_COLUMNS = [
  "User Details",
  "Requirement",
  "Listing Type",
  "Property Type",
  "Sub Type",
  "Bedrooms",
  "Construc. Status",
  "Budget",
  "Area",
  "Locality",
  "City",
  "Submitted As",
  "Date",
] as const;

// One field per column with fixed widths, shared by header, rows and skeleton so they line up
export const REQUIREMENT_GRID_CLASS =
  "grid grid-cols-[260px_280px_100px_130px_180px_90px_150px_170px_150px_180px_120px_170px_140px] items-start gap-x-8";

// Total of the fixed columns, gaps and padding; the table scrolls horizontally past the screen width
export const REQUIREMENT_TABLE_MIN_WIDTH_CLASS = "min-w-[2560px]";
