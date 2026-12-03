import { buildSearchUrl } from "@/lib/property-search-url/buildSearchUrl";
import { normalizeSearchCriteria } from "@/lib/property-search-url/normalizeSearchCriteria";
import type { PropertySearchCriteria } from "@/lib/property-search-url/searchUrl.types";

export const PG_RECENTLY_ADDED_TITLE = "Recently Added PG/Hostels";


export function buildPgRecentlyAddedHref(cityName?: string): string {
  return buildSearchUrl(
    normalizeSearchCriteria({
      transaction: "property-for-rent",
      category: "pg-co-living",
      cityName,
      more: { recentlyAdded: true },
      page: 1,
    } as PropertySearchCriteria),
  );
}
