import { buildSearchUrl } from "@/lib/property-search-url/buildSearchUrl";
import { normalizeSearchCriteria } from "@/lib/property-search-url/normalizeSearchCriteria";
import type { PropertySearchCriteria } from "@/lib/property-search-url/searchUrl.types";

export const PG_FEATURED_TITLE = "Featured PG/Hostels";

export function buildPgFeaturedHref(cityName?: string): string {
  return buildSearchUrl(
    normalizeSearchCriteria({
      transaction: "property-for-rent",
      category: "pg-co-living",
      cityName,
      more: { featured: true },
      page: 1,
    } as PropertySearchCriteria),
  );
}
