export const CONTACT_ENQUIRIES_PATH = "/backend/contact-enquiries";
export const CONTACT_ENQUIRY_QUERY_PARAM = "enquiry";

export const CONTACT_ENQUIRIES_PAGE_SIZE = 10;

type SearchParams = Record<string, string | string[] | undefined>;

export function getContactEnquiriesHref(enquiryId?: string | null): string {
  return enquiryId
    ? `${CONTACT_ENQUIRIES_PATH}?${CONTACT_ENQUIRY_QUERY_PARAM}=${encodeURIComponent(enquiryId)}`
    : CONTACT_ENQUIRIES_PATH;
}

// A repeated query param is ignored, only a single id can be highlighted
export function getHighlightEnquiryId(searchParams: SearchParams): string | null {
  const value = searchParams[CONTACT_ENQUIRY_QUERY_PARAM];
  return typeof value === "string" && value ? value : null;
}

export const CONTACT_ENQUIRY_SEARCH_MIN_CHARS = 3;

export type ContactEnquiryFilters = {
  search: string;
  city: string;
  dateFrom: string;
  dateTo: string;
};

export const DEFAULT_CONTACT_ENQUIRY_FILTERS: ContactEnquiryFilters = {
  search: "",
  city: "",
  dateFrom: "",
  dateTo: "",
};

export const CONTACT_ENQUIRY_COLUMNS = ["Contact Details", "Message", "City", "Date", "Action"] as const;

// Shared by header, rows and skeleton so the columns always line up
export const CONTACT_ENQUIRY_GRID_CLASS =
  "grid grid-cols-[minmax(0,1.5fr)_minmax(0,3fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.6fr)] items-center gap-3";

// Keeps the desktop column widths, narrower screens switch to cards instead
export const CONTACT_ENQUIRY_TABLE_MIN_WIDTH_CLASS = "min-w-[900px]";
