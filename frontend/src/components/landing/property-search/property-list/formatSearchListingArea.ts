import type { PublicSearchListing } from "./publicSearchListing.types";

const humanizeUnit = (unit: string) => unit.replace(/-/g, " ");

export type SearchListingAreaParts = { range: string; unit: string };

// The range and its unit apart, so the unit can be styled smaller
export function getSearchListingAreaParts(listing: PublicSearchListing): SearchListingAreaParts | null {
  const { carpetAreaMin, carpetAreaMax } = listing;
  if (carpetAreaMin === null) return null;

  const unit = humanizeUnit(listing.carpetAreaUnit);
  const min = carpetAreaMin.toLocaleString("en-IN");

  if (carpetAreaMax !== null && carpetAreaMin !== carpetAreaMax) {
    return { range: `${min} - ${carpetAreaMax.toLocaleString("en-IN")}`, unit };
  }
  return { range: min, unit };
}

export function formatSearchListingArea(listing: PublicSearchListing): string {
  const parts = getSearchListingAreaParts(listing);
  return parts ? `${parts.range} ${parts.unit}` : "—";
}
