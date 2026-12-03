import { ALL_INDIA_LABEL } from "@/components/shared/layout/city-selector/citySelector.shared";
import { LANDING_CATEGORY_SLUGS } from "@/lib/property-search-url/landingUrl.config";
import { buildSearchUrl } from "@/lib/property-search-url/buildSearchUrl";
import { normalizeSearchCriteria } from "@/lib/property-search-url/normalizeSearchCriteria";
import type { PropertySearchCriteria } from "@/lib/property-search-url/searchUrl.types";
import type { CitySnapshot, CitySnapshotCategory } from "@/services/landing/citySnapshot.service";

type SnapshotFilters = Pick<PropertySearchCriteria, "budgetMax" | "constructionStatuses">;

// Budget limits mirror the backend counts: 50 lakhs for residential, 1 crore for commercial
const BUDGET_LIMIT_BY_CATEGORY: Record<CitySnapshotCategory, number> = {
  residential: 5000000,
  commercial: 10000000,
};

function getStatFilters(key: keyof CitySnapshot, category: CitySnapshotCategory): Partial<SnapshotFilters> {
  switch (key) {
    case "underBudget":
      return { budgetMax: BUDGET_LIMIT_BY_CATEGORY[category] };
    case "readyToMove":
      return { constructionStatuses: ["ready-to-move"] };
    case "underConstruction":
      return { constructionStatuses: ["under-construction"] };
    default:
      return {};
  }
}

// The snapshot only counts sale listings, so the search opens the same set
export function buildSnapshotSearchUrl(key: keyof CitySnapshot, category: CitySnapshotCategory, city: string) {
  return buildSearchUrl(
    normalizeSearchCriteria({
      transaction: "property-for-sale",
      category: LANDING_CATEGORY_SLUGS[category],
      cityName: city === ALL_INDIA_LABEL ? undefined : city,
      ...getStatFilters(key, category),
      page: 1,
    } as PropertySearchCriteria),
  );
}
