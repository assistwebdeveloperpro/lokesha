import { CATEGORY_ID_BY_SLUG } from "@/lib/property-search-url/searchUrl.config";
import type {
  PropertySearchCriteria,
  TransactionSlug,
} from "@/lib/property-search-url/searchUrl.types";
import { toUrlSegment } from "@/lib/property-search-url/slug";
import {
  getFormConfig,
  type SaleFormConfig,
} from "@/components/shared/post-property/config/postPropertySaleConfig";
import {
  SUB_TYPES_BY_PROPERTY_TYPE,
  isRentListing,
  type ListingTypeId,
  type PropertyTypeId,
} from "@/components/shared/post-property/config/postPropertyForm.shared";
import { getCategoryFilters, sameValue } from "../searchFilterOptions";

export type MoreFilterContext = {
  propertyTypeId: PropertyTypeId;
  listingTypeId: ListingTypeId;
  subTypeIds: string[];
  isRent: boolean;
  formConfigs: SaleFormConfig[];
};

export function listingTypeFromTransaction(
  transaction: TransactionSlug,
): ListingTypeId {
  return transaction === "property-for-sale" ? "sale" : "rent-lease";
}

// A search category can span several post-property types, e.g. plot-land
const PROPERTY_TYPE_IDS_BY_CATEGORY: Record<string, PropertyTypeId[]> = {
  "plot-land": ["plot", "land"],
  all: ["residential", "commercial", "plot", "land"],
};

export const propertyTypeIdsOf = (categoryId: string): PropertyTypeId[] =>
  PROPERTY_TYPE_IDS_BY_CATEGORY[categoryId] ?? [categoryId as PropertyTypeId];

const subTypesOf = (categoryId: string) =>
  propertyTypeIdsOf(categoryId).flatMap((propertyTypeId) =>
    (SUB_TYPES_BY_PROPERTY_TYPE[propertyTypeId] ?? []).map((item) => ({
      ...item,
      propertyTypeId,
    })),
  );

// The post-property type of the first picked sub type, e.g. a land sub type under plot-land
export function propertyTypeIdOfUrlValues(
  categoryId: string,
  urlValues: string[],
): PropertyTypeId {
  const picked = subTypesOf(categoryId).find((item) =>
    urlValues.some((value) => sameValue(toUrlSegment(item.label), value)),
  );
  return picked?.propertyTypeId ?? propertyTypeIdsOf(categoryId)[0];
}

export function urlPropertyTypeToSubTypeId(
  categoryId: string,
  urlValue: string,
): string | undefined {
  return subTypesOf(categoryId).find((item) =>
    sameValue(toUrlSegment(item.label), urlValue),
  )?.id;
}

export function resolveSearchSubTypeIds(
  criteria: PropertySearchCriteria,
): string[] {
  const categoryId = CATEGORY_ID_BY_SLUG[criteria.category];
  const allSubTypes = subTypesOf(categoryId).map((item) => item.id);

  if (categoryId === "pg-co-living") {
    return allSubTypes.length > 0 ? [allSubTypes[0]] : [];
  }

  const { propertyTypeOptions } = getCategoryFilters(criteria.category);
  const allUrlValues = propertyTypeOptions.map((option) => option.value);
  const selectedUrlValues =
    criteria.propertyTypes.length > 0 ? criteria.propertyTypes : allUrlValues;

  const ids = selectedUrlValues
    .map((value) => urlPropertyTypeToSubTypeId(categoryId, value))
    .filter((id): id is string => Boolean(id));

  return ids.length > 0 ? [...new Set(ids)] : allSubTypes;
}

export function buildMoreFilterContext(
  criteria: PropertySearchCriteria,
): MoreFilterContext {
  const categoryId = CATEGORY_ID_BY_SLUG[criteria.category];
  const [propertyTypeId] = propertyTypeIdsOf(categoryId);
  const listingTypeId = listingTypeFromTransaction(criteria.transaction);
  const subTypeIds = resolveSearchSubTypeIds(criteria);
  const isRent = isRentListing(listingTypeId);
  const subTypes = subTypesOf(categoryId);

  const formConfigs = subTypeIds
    .map((subTypeId) =>
      getFormConfig(
        listingTypeId,
        subTypes.find((item) => item.id === subTypeId)?.propertyTypeId ??
          propertyTypeId,
        subTypeId,
        false,
      ),
    )
    .filter((config): config is SaleFormConfig => config !== null);

  return {
    propertyTypeId,
    listingTypeId,
    subTypeIds,
    isRent,
    formConfigs,
  };
}

export function primarySubTypeId(context: MoreFilterContext): string | undefined {
  return context.subTypeIds.length === 1 ? context.subTypeIds[0] : undefined;
}
