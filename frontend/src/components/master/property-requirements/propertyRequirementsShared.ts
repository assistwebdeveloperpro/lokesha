import type { DropdownOption } from "@/components/shared/CustomDropdown";
import {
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

export const REQUIREMENT_COLUMNS = [
  "User Details",
  "Requirement",
  "Listing Type",
  "Property Type",
  "Locality & City",
  "Date",
] as const;

// Shared by header, rows and skeleton so the columns always line up
export const REQUIREMENT_GRID_CLASS =
  "grid grid-cols-[minmax(0,1.4fr)_minmax(0,2fr)_minmax(0,0.8fr)_minmax(0,1.2fr)_minmax(0,1.2fr)_minmax(0,0.9fr)] items-center gap-3";

// Keeps the desktop column widths, narrower screens switch to cards instead
export const REQUIREMENT_TABLE_MIN_WIDTH_CLASS = "min-w-[1050px]";
