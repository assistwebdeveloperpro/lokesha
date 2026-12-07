"use client";

import { useCategoryPropertyCounts } from "../../residential-properties/useCategoryPropertyCounts";
import { buildPgCategoryCriteria, PG_TYPE_CATEGORIES } from "./pgTypeCategories";

export function usePgPropertyCounts(cityName: string | undefined, isEnabled: boolean) {
  return useCategoryPropertyCounts(PG_TYPE_CATEGORIES, buildPgCategoryCriteria, cityName, isEnabled);
}
