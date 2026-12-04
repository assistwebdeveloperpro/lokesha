import { EMPTY_MORE_FILTERS } from "@/lib/property-search-url/moreFilters.types";
import { normalizeSearchCriteria } from "@/lib/property-search-url/normalizeSearchCriteria";
import type { PropertySearchCriteria } from "@/lib/property-search-url/searchUrl.types";

export type PgTypeCategory = {
  id: string;
  title: string;
  imageSrc: string;
  genders?: string[];
  foods?: string[];
};

const BANNER_PATH = "/assets/images/banner-images";

// Every food option except "not-available"
export const PG_FOOD_AVAILABLE_OPTIONS = ["breakfast", "lunch", "dinner", "veg", "non-veg"];

export const PG_TYPE_CATEGORIES: PgTypeCategory[] = [
  {
    id: "for-boys",
    title: "PG For Boys",
    imageSrc: `${BANNER_PATH}/pg-for-boys.jpg`,
    genders: ["male"],
  },
  {
    id: "for-girls",
    title: "PG For Girls",
    imageSrc: `${BANNER_PATH}/pg-for-girls.jpg`,
    genders: ["female"],
  },
  {
    id: "food-available",
    title: "Food Available",
    imageSrc: `${BANNER_PATH}/food-available.jpg`,
    foods: PG_FOOD_AVAILABLE_OPTIONS,
  },
];

export function buildPgCategoryCriteria(
  category: PgTypeCategory,
  cityName?: string,
): PropertySearchCriteria {
  return normalizeSearchCriteria({
    transaction: "property-for-rent",
    category: "pg-co-living",
    cityName,
    genders: category.genders,
    more: { ...EMPTY_MORE_FILTERS, foods: category.foods ?? [] },
    page: 1,
  } as PropertySearchCriteria);
}
