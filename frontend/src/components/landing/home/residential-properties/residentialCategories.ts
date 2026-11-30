import { ALL_INDIA_LABEL } from "@/components/shared/layout/city-selector/citySelector.shared";
import { EMPTY_MORE_FILTERS } from "@/lib/property-search-url/moreFilters.types";
import { normalizeSearchCriteria } from "@/lib/property-search-url/normalizeSearchCriteria";
import type { PropertySearchCriteria } from "@/lib/property-search-url/searchUrl.types";

export type ResidentialCategory = {
  id: string;
  title: string;
  imageSrc: string;
  constructionStatuses?: string[];
  furnishingStatuses?: string[];
  postedBy?: string[];
};

const BANNER_PATH = "/assets/images/banner-images";

export const RESIDENTIAL_CATEGORIES: ResidentialCategory[] = [
  {
    id: "ready-to-move",
    title: "Ready to move flats",
    imageSrc: `${BANNER_PATH}/ready-to-move-property.jpg`,
    constructionStatuses: ["ready-to-move"],
  },
  {
    id: "sample-house-ready",
    title: "Sample House ready projects",
    imageSrc: `${BANNER_PATH}/sameple-house-ready-.jpg`,
    postedBy: ["builder"],
  },
  {
    id: "zero-brokerage",
    title: "Zero brokerage deals",
    imageSrc: `${BANNER_PATH}/zero-brokerage-deals.jpg`,
    postedBy: ["buyer_owner_tenant"],
  },
  {
    id: "fully-furnished",
    title: "Fully furnished flats",
    imageSrc: `${BANNER_PATH}/fully-furnished-flats.jpeg`,
    furnishingStatuses: ["furnished"],
  },
];

export function buildCategoryCriteria(
  category: ResidentialCategory,
  city: string,
): PropertySearchCriteria {
  return normalizeSearchCriteria({
    transaction: "property-for-sale",
    category: "residential-real-estate",
    cityName: city === ALL_INDIA_LABEL ? undefined : city,
    constructionStatuses: category.constructionStatuses,
    postedBy: category.postedBy,
    more: {
      ...EMPTY_MORE_FILTERS,
      furnishingStatuses: category.furnishingStatuses ?? [],
    },
    page: 1,
  } as PropertySearchCriteria);
}

const includesAll = (current: string[], values: string[] = []) =>
  values.every((value) => current.includes(value));

// A category is active when the search applies all of its filters
export function findActiveCategories(criteria: PropertySearchCriteria): ResidentialCategory[] {
  if (criteria.category !== "residential-real-estate") return [];

  return RESIDENTIAL_CATEGORIES.filter(
    (category) =>
      includesAll(criteria.constructionStatuses, category.constructionStatuses) &&
      includesAll(criteria.postedBy, category.postedBy) &&
      includesAll(criteria.more.furnishingStatuses, category.furnishingStatuses),
  );
}
