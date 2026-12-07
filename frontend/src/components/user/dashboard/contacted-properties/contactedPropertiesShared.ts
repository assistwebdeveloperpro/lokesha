import type { ContactedAvailability } from "@/services/user/userContactedProperties.service";

export const CONTACTED_PAGE_SIZE = 10;

export const CONTACTED_TABS: { value: ContactedAvailability; label: string }[] = [
  { value: "all", label: "All" },
  { value: "available", label: "Available" },
  { value: "unavailable", label: "No longer available" },
];

export const CONTACTED_TABLE_COLUMNS = [
  "Property",
  "Price & Area",
  "Contact Person",
  "Contacted",
  "Status",
  "Action",
] as const;

// Shared by header, rows and skeleton so the columns always line up
export const CONTACTED_GRID_CLASS =
  "xl:grid-cols-[1.5fr_1.5fr_1.1fr_0.9fr_0.7fr_0.9fr] xl:items-center xl:gap-4 xl:text-nowrap";

export const CONTACTED_ROW_LAYOUT_CLASS = `grid grid-cols-2 gap-3 ${CONTACTED_GRID_CLASS}`;

export const CONTACTED_ROW_CARD_CLASS =
  "rounded-2xl border border-slate-200 border-t-4 border-t-sky-500 bg-white p-4 shadow-md shadow-slate-200/70 sm:p-5 xl:rounded-none xl:border-0 xl:border-b xl:border-slate-100 xl:bg-transparent xl:px-5 xl:shadow-none xl:last:border-b-0";

export const CONTACTED_LIST_CLASS = "space-y-5 xl:space-y-0";

export const CONTACTED_CELL_CLASS =
  "min-w-0 rounded-xl bg-slate-50 p-3 ring-1 ring-slate-200/80 xl:bg-transparent xl:p-0 xl:ring-0";

export const CONTACTED_FULL_CELL_CLASS = "col-span-2 xl:col-span-1";

export const CONTACTED_HEADER_LAYOUT_CLASS = `hidden xl:grid ${CONTACTED_GRID_CLASS}`;

export const CONTACTED_TABLE_MIN_WIDTH_CLASS = "xl:min-w-[1100px]";

export const CONTACTED_CELL_LABEL_CLASS = "mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-sky-700 xl:hidden";

export const CONTACTED_EMPTY_STATES: Record<"all" | "filtered", { title: string; description: string }> = {
  all: {
    title: "No contacted properties yet",
    description: "Properties you contact will appear here so you can follow up on them anytime.",
  },
  filtered: {
    title: "Nothing in this view",
    description: "No contacted properties match this filter. Try another tab.",
  },
};
