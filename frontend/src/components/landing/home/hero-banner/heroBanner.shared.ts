export const DEFAULT_HERO_TITLE = "Your Next Address Starts Here";

export const DEFAULT_HERO_DESCRIPTION =
  "Explore verified homes, workspaces and land across the city, all in one place.";

export const NEW_PROJECTS_HREF = "/new-projects";

export const TAB_LIST_CLASS =
  "flex w-full min-w-0 flex-nowrap items-stretch overflow-x-auto touch-pan-x whitespace-nowrap pt-3 [-ms-overflow-style:none] scrollbar-none [&::-webkit-scrollbar]:hidden";

export const FOCUS_RING =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400";

export const SCROLLBAR_NAVY_BLUE =
  "scrollbar-navy-blue [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded [&::-webkit-scrollbar-thumb]:bg-[#12192b] [&::-webkit-scrollbar-track]:bg-[#e8eef5]";

export const CHIP_SELECTED =
  "border-navy-blue bg-sky-50 text-navy-blue shadow-sm ring-1 ring-sky-100";

export const CHIP_DEFAULT =
  "border-slate-200 bg-white text-slate-700 hover:cursor-pointer hover:border-sky-200 hover:bg-sky-50";

export const MENU_ITEM_ACTIVE = "bg-sky-50 text-navy-blue font-semibold";

export const MENU_ITEM_DEFAULT =
  "text-slate-700 hover:cursor-pointer hover:bg-sky-50 hover:text-navy-blue";

export const FILTER_TAB_ACTIVE =
  "-mb-px border-b-3 border-b-navy-blue text-navy-blue bg-sky-100 font-semibold hover:bg-sky-100";

export const FILTER_TAB_ACTIVE_FIRST = `${FILTER_TAB_ACTIVE} rounded-tl-2xl`;

export const FILTER_TAB_ACTIVE_LAST = `${FILTER_TAB_ACTIVE} rounded-tr-2xl`;

export const FILTER_TAB_DEFAULT =
  "-mb-px border-b-2 border-b-transparent text-slate-700 hover:text-navy-blue";

export const FILTER_SECTION_EXPANDED =
  "border border-navy-blue bg-navy-blue text-white shadow-sm";

export const FILTER_SECTION_SELECTED =
  "border border-navy-blue bg-sky-50 text-navy-blue shadow-sm";

export const FILTER_SECTION_DEFAULT =
  "border border-slate-300 bg-white text-slate-700 shadow-sm hover:border-sky-200 hover:bg-sky-50";

export const CATEGORY_TAB_DEFAULT =
  "-mb-px border-b-2 border-b-transparent text-slate-600 hover:cursor-pointer hover:bg-sky-50 hover:text-navy-blue";

export const BAR_HEIGHT =
  "h-12 min-h-12 shrink-0 lg:h-full lg:min-h-12";

export const BAR_CONTROL =
  `inline-flex ${BAR_HEIGHT} w-full items-center justify-between gap-2 bg-white px-2 sm:px-3.5 text-sm font-semibold text-slate-800 transition hover:bg-sky-50 hover:cursor-pointer lg:min-w-[5.5rem]`;

export type PropertyCategory =
  | "residential"
  | "commercial"
  | "new-projects"
  | "pg-co-living"
  | "plot-land"
  | "all";

export type SearchTagKind = "city" | "locality" | "project" | "builder";

export type SearchTag = {
  kind: SearchTagKind;
  label: string;
};

export type TransactionType = "buy" | "rent" | "lease";

export const TRANSACTION_LABELS: Record<TransactionType, string> = {
  buy: "Buy",
  rent: "Rent",
  lease: "Lease",
};

export const COMMERCIAL_TRANSACTION_OPTIONS: TransactionType[] = ["buy", "lease"];
export const DEFAULT_TRANSACTION_OPTIONS: TransactionType[] = ["buy", "rent"];
export const PLOT_LAND_TRANSACTION_OPTIONS: TransactionType[] = ["buy"];

export type FilterSection =
  | "bedroom"
  | "budget"
  | "construction"
  | "saleType"
  | "area"
  | "occupancy"
  | "gender";

export type SimpleDropdown = "transaction" | "property-panel";

export const CATEGORIES: {
  id: PropertyCategory;
  label: string;
  title: string;
  description: string;
  navigatesAway?: boolean;
}[] = [
  {
    id: "residential",
    label: "Residential",
    title: "Find a Home That Feels Like Yours",
    description:
      "Discover apartments, independent houses, and villas that match your lifestyle, preferences.",
  },
  {
    id: "commercial",
    label: "Commercial",
    title: "Find the Perfect Space for Your Business",
    description:
      "Explore shops, offices, and showrooms in prime locations.",
  },
  {
    id: "new-projects",
    label: "New Projects",
    title: "Be First to Discover New Launches",
    description:
      "Explore the latest launches from trusted builders before they sell out.",
    navigatesAway: true,
  },
  {
    id: "pg-co-living",
    label: "PG/Co-living",
    title: "Find Your Perfect Place to Stay",
    description:
      "Explore comfortable PGs and co-living spaces near work and college.",
  },
  {
    id: "plot-land",
    label: "Plots/Lands",
    title: "Build Your Future on the Right Plot or Land",
    description:
      "Explore plots and lands for homes, agriculture, industry, or investment.",
  },
];

type SearchablePropertyCategory = Exclude<
  PropertyCategory,
  "new-projects" | "pg-co-living"
>;

const CATEGORY_PROPERTY_TYPES: Record<Exclude<SearchablePropertyCategory, "all">, string[]> = {
  residential: [
    "Flat/Apartment",
    "Bungalow/Villa",
    "Studio Apartment",
    "Weekend Homes",
    "Farm House",
    "Penthouse",
    "Duplex",
  ],
  commercial: [
    "Shop",
    "Office",
    "Showroom",
    "Cold Storage",
    "Industrial Shed",
    "Guest House",
    "Hotel/Resort",
    "Warehouse/Godown",
    "Co-working Space/Business Centre",
  ],
  "plot-land": [
    "Residential Plot",
    "Industrial Plot",
    "Commercial Plot",
    "Agriculture Land",
    "Non-Agriculture Land",
    "Commercial Land",
    "Residential Land",
    "Industrial Land",
  ],
};

// "all" lists the types of every searchable category
export const PROPERTY_TYPES: Record<SearchablePropertyCategory, string[]> = {
  ...CATEGORY_PROPERTY_TYPES,
  all: Object.values(CATEGORY_PROPERTY_TYPES).flat(),
};

const DEFAULT_PROPERTY_TYPE_SET: Record<
  SearchablePropertyCategory,
  readonly string[]
> = {
  residential: ["Flat/Apartment"],
  commercial: ["Shop", "Office", "Showroom"],
  "plot-land": [
    "Residential Plot",
    "Industrial Plot",
    "Commercial Plot",
    "Residential Land",
    "Commercial Land",
  ],
  all: [],
};

export function defaultPropertyTypes(category: PropertyCategory): string[] {
  const options = PROPERTY_TYPES[category as SearchablePropertyCategory];
  if (!options) return [];
  const selected = DEFAULT_PROPERTY_TYPE_SET[category as SearchablePropertyCategory];
  return options.filter((type) => selected.includes(type));
}

export const BEDROOM_OPTIONS = [
  "+1BHK",
  "+2BHK",
  "+3BHK",
  "+4BHK",
  "+5BHK",
  "+6BHK",
  "+7BHK",
  "+8BHK",
  "+9BHK",
  "+10BHK",
];

export const CONSTRUCTION_OPTIONS = [
  "Ready to Move",
  "Under Construction",
  "Pre Launch",
] as const;

export const SALE_TYPE_OPTIONS = ["New", "Resale"] as const;

export const OCCUPANCY_OPTIONS = ["Single", "Double", "Triple", "Triple+"] as const;

export const GENDER_OPTIONS = ["Male", "Female", "Both"] as const;

export const TRUST_ITEMS = [
  "Personal Property Manager",
  "Easy Property Discovery",
  "Verified Property Listing",
] as const;

export const RESIDENTIAL_BUDGET = { min: 500_000, max: 100_000_000 };
export const DEFAULT_BUDGET = RESIDENTIAL_BUDGET;
export const PG_BUDGET = { min: 1_000, max: 100_000 };
export const AREA_RANGE = { min: 100, max: 50_000 };

export function formatBudget(value: number, isPg: boolean): string {
  if (isPg) {
    return `₹${value.toLocaleString("en-IN")}`;
  }
  if (value >= 10_000_000) {
    return `₹${(value / 10_000_000).toFixed(2)} Cr`;
  }
  return `₹${(value / 100_000).toFixed(2)} Lac`;
}

export function formatAreaNumber(value: number): string {
  return value.toLocaleString("en-IN");
}

export function formatArea(value: number): string {
  return `${formatAreaNumber(value)} sq ft`;
}

export function categoryPropertyLabel(category: PropertyCategory): string {
  switch (category) {
    case "residential":
      return "Residential";
    case "commercial":
      return "Commercial";
    case "plot-land":
      return "Plots/Lands";
    case "pg-co-living":
      return "PG";
    case "all":
      return "All Properties";
    default:
      return "Property";
  }
}

export function filterSectionsForCategory(
  category: PropertyCategory,
): FilterSection[] {
  switch (category) {
    case "residential":
      return ["bedroom", "budget", "saleType"];
    case "pg-co-living":
      return ["budget", "occupancy", "gender"];
    case "commercial":
      return ["budget", "area", "saleType"];
    case "plot-land":
      return ["budget", "area", "saleType"];
    case "all":
      return ["budget", "area"];
    default:
      return [];
  }
}

export function filterSectionLabel(section: FilterSection): string {
  switch (section) {
    case "bedroom":
      return "Bedroom";
    case "budget":
      return "Budget";
    case "construction":
      return "Construction Status";
    case "saleType":
      return "Sale Type";
    case "area":
      return "Area (sq ft)";
    case "occupancy":
      return "Occupancy";
    case "gender":
      return "Gender";
  }
}

export type FilterSelectionState = {
  isPg: boolean;
  selectedBedrooms: string[];
  selectedConstruction: string[];
  selectedSaleTypes: string[];
  selectedOccupancy: string[];
  selectedGender: string[];
  budgetMin: number;
  budgetMax: number;
  pgBudgetMin: number;
  pgBudgetMax: number;
  areaMin: number;
  areaMax: number;
};

export function filterSectionHasSelection(
  section: FilterSection,
  state: FilterSelectionState,
): boolean {
  switch (section) {
    case "bedroom":
      return state.selectedBedrooms.length > 0;
    case "construction":
      return state.selectedConstruction.length > 0;
    case "saleType":
      return state.selectedSaleTypes.length > 0;
    case "occupancy":
      return state.selectedOccupancy.length > 0;
    case "gender":
      return state.selectedGender.length > 0;
    case "budget":
      if (state.isPg) {
        return (
          state.pgBudgetMin !== PG_BUDGET.min ||
          state.pgBudgetMax !== PG_BUDGET.max
        );
      }
      return (
        state.budgetMin !== DEFAULT_BUDGET.min ||
        state.budgetMax !== DEFAULT_BUDGET.max
      );
    case "area":
      return (
        state.areaMin !== AREA_RANGE.min || state.areaMax !== AREA_RANGE.max
      );
  }
}
