import { formatPriceAmount } from "@/components/user/dashboard/manage-properties/managePropertiesShared";

export const BROCHURE_DOWNLOADS_PAGE_SIZE = 10;

export const BROCHURE_DOWNLOAD_COLUMNS = [
  "No.",
  "Enquirer Details",
  "Property Details",
  "Price & Area",
  "Downloaded Date",
  "Action",
] as const;

// Shared by header, rows and skeleton so the columns always line up
export const BROCHURE_DOWNLOAD_GRID_CLASS =
  "grid grid-cols-[56px_minmax(0,1.4fr)_minmax(0,1.8fr)_minmax(0,1fr)_minmax(0,1fr)_64px] items-center gap-3";

// Keeps the desktop column widths, smaller screens scroll sideways instead of wrapping
export const BROCHURE_DOWNLOAD_TABLE_MIN_WIDTH_CLASS = "min-w-[1000px]";

export const formatDownloadPrice = (price: number | null): string => (price === null ? "—" : formatPriceAmount(price));

export const formatDownloadArea = (areaSqft: number | null): string =>
  areaSqft === null ? "—" : `${areaSqft.toLocaleString("en-IN")} sq ft`;

export const getRowNumber = (page: number, index: number): number => (page - 1) * BROCHURE_DOWNLOADS_PAGE_SIZE + index + 1;
