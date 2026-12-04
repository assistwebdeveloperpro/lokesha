"use client";

import { useEffect, useMemo, useState } from "react";
import { toSearchApiQuery } from "@/lib/property-search-url/toSearchApiQuery";
import { searchProperties } from "@/services/landing/propertySearch.service";
import { useLandingUrlCriteria } from "../../limelight-projects/useLandingUrlCriteria";
import {
  buildPlotLandCategoryCriteria,
  PLOT_LAND_CATEGORIES,
  type PlotLandCategory,
} from "./plotLandCategories";

const PLOT_LAND_CATEGORY_SLUG = "plot-land";

type CategoriesResult = { key: string; categories: PlotLandCategory[] };

// Only categories with at least one listing are shown, so a card never opens an empty result page
export function usePlotLandCategories() {
  const criteria = useLandingUrlCriteria();
  const isVisible = criteria?.category === PLOT_LAND_CATEGORY_SLUG;
  const transaction = criteria?.transaction ?? "property-for-sale";
  const cityName = criteria?.cityName;
  const requestKey = `${transaction}:${cityName ?? ""}`;
  const [result, setResult] = useState<CategoriesResult | null>(null);

  useEffect(() => {
    if (!isVisible) return;
    const controller = new AbortController();

    Promise.all(
      PLOT_LAND_CATEGORIES.map(async (category) => {
        const query = toSearchApiQuery(buildPlotLandCategoryCriteria(category, transaction, cityName));
        const { total } = await searchProperties(`${query}&pageSize=1`, controller.signal);
        return total > 0 ? category : null;
      }),
    )
      .then((available) =>
        setResult({
          key: requestKey,
          categories: available.filter((category): category is PlotLandCategory => category !== null),
        }),
      )
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        console.error("Unable to load plot and land categories", error);
        setResult({ key: requestKey, categories: [] });
      });

    return () => controller.abort();
  }, [isVisible, transaction, cityName, requestKey]);

  const isCurrent = result?.key === requestKey;

  return useMemo(
    () => ({
      isVisible,
      transaction,
      cityName,
      categories: isCurrent ? result.categories : [],
      isLoading: isVisible && !isCurrent,
    }),
    [isVisible, transaction, cityName, isCurrent, result],
  );
}
