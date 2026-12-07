"use client";

import { useEffect, useRef, useState } from "react";
import type { PropertySearchCriteria } from "@/lib/property-search-url/searchUrl.types";
import { toSearchApiQuery } from "@/lib/property-search-url/toSearchApiQuery";
import { searchProperties } from "@/services/landing/propertySearch.service";

type CountsResult = { cityName?: string; counts: Record<string, number> };

type BuildCriteria<T, C> = (category: T, cityName: C) => PropertySearchCriteria;

// Returns null while counts are loading, so callers can hide the section until known
export function useCategoryPropertyCounts<T extends { id: string }, C extends string | undefined>(
  categories: readonly T[],
  buildCriteria: BuildCriteria<T, C>,
  cityName: C,
  isEnabled = true,
) {
  const [result, setResult] = useState<CountsResult | null>(null);
  const buildCriteriaRef = useRef(buildCriteria);
  buildCriteriaRef.current = buildCriteria;

  useEffect(() => {
    if (!isEnabled) return;
    const controller = new AbortController();

    Promise.all(
      categories.map(async (category) => {
        const query = toSearchApiQuery(buildCriteriaRef.current(category, cityName));
        const { total } = await searchProperties(query, controller.signal);
        return [category.id, total] as const;
      }),
    )
      .then((entries) => setResult({ cityName, counts: Object.fromEntries(entries) }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        console.error("Unable to load category property counts", error);
        setResult({ cityName, counts: {} });
      });

    return () => controller.abort();
  }, [categories, cityName, isEnabled]);

  // Ignore stale counts while the next city is loading
  return result && result.cityName === cityName ? result.counts : null;
}
