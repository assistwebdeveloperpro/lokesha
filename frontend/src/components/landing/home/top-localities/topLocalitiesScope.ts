import { LANDING_CATEGORY_SLUGS, type LandingCategory } from "@/lib/property-search-url/landingUrl.config";
import type { PropertySearchCriteria, TransactionSlug } from "@/lib/property-search-url/searchUrl.types";
import type { TopLocalitiesScope, TopLocalitiesListingType } from "@/services/landing/topLocalities.service";

export const DEFAULT_TOP_LOCALITIES_SCOPE: TopLocalitiesScope = {
  category: "residential",
  listingType: "sale",
};

const TRANSACTION_BY_LISTING_TYPE: Record<TopLocalitiesListingType, TransactionSlug> = {
  sale: "property-for-sale",
  "rent-lease": "property-for-rent",
};

const CATEGORY_BY_SLUG = Object.fromEntries(
  Object.entries(LANDING_CATEGORY_SLUGS).map(([category, slug]) => [slug, category]),
) as Record<string, LandingCategory>;

// Rent and lease share one listing type on the backend
export function resolveTopLocalitiesScope(criteria: PropertySearchCriteria): TopLocalitiesScope | null {
  const category = CATEGORY_BY_SLUG[criteria.category];
  if (!category) return null;

  return {
    category,
    listingType: criteria.transaction === "property-for-sale" ? "sale" : "rent-lease",
  };
}

export const getScopeCategorySlug = ({ category }: TopLocalitiesScope) => LANDING_CATEGORY_SLUGS[category];

export const getScopeTransaction = ({ listingType }: TopLocalitiesScope) =>
  TRANSACTION_BY_LISTING_TYPE[listingType];
