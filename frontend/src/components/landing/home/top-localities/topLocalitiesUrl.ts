import { ALL_INDIA_LABEL } from "@/components/shared/layout/city-selector/citySelector.shared";
import { buildSearchUrl } from "@/lib/property-search-url/buildSearchUrl";
import { normalizeSearchCriteria } from "@/lib/property-search-url/normalizeSearchCriteria";
import type { PropertySearchCriteria } from "@/lib/property-search-url/searchUrl.types";
import type { TopLocalitiesScope } from "@/services/landing/topLocalities.service";
import {
  DEFAULT_TOP_LOCALITIES_SCOPE,
  getScopeCategorySlug,
  getScopeTransaction,
} from "./topLocalitiesScope";

export const TOP_LOCALITIES_PATH = "/property/top-localities";

// The search opens the same category and listing type the localities were counted for
export function buildLocalitySearchUrl(
  locality: string,
  city: string,
  scope: TopLocalitiesScope = DEFAULT_TOP_LOCALITIES_SCOPE,
) {
  return buildSearchUrl(
    normalizeSearchCriteria({
      transaction: getScopeTransaction(scope),
      category: getScopeCategorySlug(scope),
      cityName: city === ALL_INDIA_LABEL ? undefined : city,
      localities: [locality],
      page: 1,
    } as PropertySearchCriteria),
  );
}

export function buildTopLocalitiesHref(city: string, scope?: TopLocalitiesScope) {
  const params = new URLSearchParams();
  if (city !== ALL_INDIA_LABEL) params.set("city", city);
  if (scope) {
    params.set("category", scope.category);
    params.set("listingType", scope.listingType);
  }
  const query = params.toString();
  return query ? `${TOP_LOCALITIES_PATH}?${query}` : TOP_LOCALITIES_PATH;
}
