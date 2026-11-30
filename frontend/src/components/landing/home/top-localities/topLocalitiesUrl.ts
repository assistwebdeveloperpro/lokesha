import { ALL_INDIA_LABEL } from "@/components/shared/layout/city-selector/citySelector.shared";
import { buildSearchUrl } from "@/lib/property-search-url/buildSearchUrl";
import { normalizeSearchCriteria } from "@/lib/property-search-url/normalizeSearchCriteria";
import type { PropertySearchCriteria } from "@/lib/property-search-url/searchUrl.types";

export const TOP_LOCALITIES_PATH = "/property/top-localities";

// Localities are counted for residential properties on sale, so the search opens the same set
export function buildLocalitySearchUrl(locality: string, city: string) {
  return buildSearchUrl(
    normalizeSearchCriteria({
      transaction: "property-for-sale",
      category: "residential-real-estate",
      cityName: city === ALL_INDIA_LABEL ? undefined : city,
      localities: [locality],
      page: 1,
    } as PropertySearchCriteria),
  );
}

export function buildTopLocalitiesHref(city: string) {
  return city === ALL_INDIA_LABEL
    ? TOP_LOCALITIES_PATH
    : `${TOP_LOCALITIES_PATH}?${new URLSearchParams({ city })}`;
}
