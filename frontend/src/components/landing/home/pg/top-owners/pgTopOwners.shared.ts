import { buildSearchUrl } from "@/lib/property-search-url/buildSearchUrl";
import { normalizeSearchCriteria } from "@/lib/property-search-url/normalizeSearchCriteria";
import type { PropertySearchCriteria } from "@/lib/property-search-url/searchUrl.types";

export const PG_TOP_OWNERS_TITLE = "Top PG Owners";

export function buildPgTopOwnersHref(cityName?: string): string {
  return buildSearchUrl(
    normalizeSearchCriteria({
      transaction: "property-for-rent",
      category: "pg-co-living",
      cityName,
      more: { topPgOwners: true },
      page: 1,
    } as PropertySearchCriteria),
  );
}
