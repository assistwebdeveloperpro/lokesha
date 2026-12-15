export const CUSTOMER_REVIEWS_PAGE_SIZE = 10;
export const MAX_RATING = 5;

export const CUSTOMER_REVIEW_COLUMNS = [
  "User Name",
  "Email",
  "Phone Number",
  "Star Rating",
  "Review Description",
  "Submitted Date",
] as const;

// Shared by header, rows and skeleton so the columns always line up
export const CUSTOMER_REVIEW_GRID_CLASS =
  "grid grid-cols-[minmax(0,1.2fr)_minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,2.5fr)_minmax(0,1fr)] items-center gap-3";

// Keeps the desktop column widths, narrower screens switch to cards instead
export const CUSTOMER_REVIEW_TABLE_MIN_WIDTH_CLASS = "min-w-[1000px]";
