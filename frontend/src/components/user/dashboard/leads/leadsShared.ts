export const LEADS_PATH = "/user/leads";
export const LEAD_QUERY_PARAM = "lead";

export const LEADS_PAGE_SIZE = 10;

export const LEADS_TABLE_COLUMNS = [
  "Property Details",
  "Price & Area",
  "Enquirer Details",
  "Enquiry Date",
  "Contact Status",
  "Action",
] as const;

// Shared by header, rows and skeleton so the columns always line up
export const LEADS_GRID_CLASS =
  "xl:grid-cols-[1.5fr_1.3fr_1.3fr_0.9fr_0.9fr_0.9fr] xl:items-center xl:gap-4 xl:text-nowrap";

export const LEADS_ROW_LAYOUT_CLASS = `grid grid-cols-2 gap-3 ${LEADS_GRID_CLASS}`;

export const LEADS_ROW_CARD_CLASS =
  "rounded-2xl border border-slate-200 border-t-4 border-t-sky-500 p-4 shadow-md shadow-slate-200/70 sm:p-5 xl:rounded-none xl:border-0 xl:border-b xl:border-slate-100 xl:px-5 xl:py-4 xl:shadow-none xl:last:border-b-0";

export const LEADS_ROW_DEFAULT_CLASS = "bg-white xl:bg-transparent xl:hover:bg-slate-50";

export const LEADS_LIST_CLASS = "space-y-5 xl:space-y-0";

export const LEADS_CELL_CLASS =
  "min-w-0 rounded-xl bg-slate-50 p-3 ring-1 ring-slate-200/80 xl:bg-transparent xl:p-0 xl:ring-0";

export const LEADS_FULL_CELL_CLASS = "col-span-2 xl:col-span-1";

export const LEADS_HEADER_LAYOUT_CLASS = `hidden xl:grid ${LEADS_GRID_CLASS}`;

export const LEADS_CELL_LABEL_CLASS =
  "mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-sky-700 xl:hidden";

export const LEADS_TABLE_MIN_WIDTH_CLASS = "xl:min-w-[1200px]";

export const LEADS_EMPTY_STATE = {
  title: "No leads yet",
  description: "Verified enquiries on your properties will appear here once Lokesha shares them with you.",
};

export const HIGHLIGHT_ROW_CLASS = "bg-sky-50 ring-2 ring-inset ring-sky-300";

type SearchParams = Record<string, string | string[] | undefined>;

export function getLeadsHref(leadId?: string | null): string {
  return leadId ? `${LEADS_PATH}?${LEAD_QUERY_PARAM}=${encodeURIComponent(leadId)}` : LEADS_PATH;
}

// A repeated query param is ignored, only a single id can be highlighted
export function getHighlightLeadId(searchParams: SearchParams): string | null {
  const value = searchParams[LEAD_QUERY_PARAM];
  return typeof value === "string" && value ? value : null;
}

// The phone in question is the lister's own, shared with the enquirer
export function getPhoneStatusLabel(phoneRevealed: boolean): string {
  return phoneRevealed ? "Your number shared" : "Your number hidden";
}
