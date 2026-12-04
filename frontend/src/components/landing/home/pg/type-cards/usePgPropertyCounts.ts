"use client";

import { useEffect, useState } from "react";
import { toSearchApiQuery } from "@/lib/property-search-url/toSearchApiQuery";
import { searchProperties } from "@/services/landing/propertySearch.service";
import { buildPgCategoryCriteria, PG_TYPE_CATEGORIES } from "./pgTypeCategories";

type PgCountsResult = { cityName?: string; counts: Record<string, number> };

const EMPTY_COUNTS: Record<string, number> = {};

export function usePgPropertyCounts(cityName: string | undefined, isEnabled: boolean) {
  const [result, setResult] = useState<PgCountsResult | null>(null);

  useEffect(() => {
    if (!isEnabled) return;
    const controller = new AbortController();

    Promise.all(
      PG_TYPE_CATEGORIES.map(async (category) => {
        const query = toSearchApiQuery(buildPgCategoryCriteria(category, cityName));
        const { total } = await searchProperties(query, controller.signal);
        return [category.id, total] as const;
      }),
    )
      .then((entries) => setResult({ cityName, counts: Object.fromEntries(entries) }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        console.error("Unable to load PG property counts", error);
        setResult({ cityName, counts: {} });
      });

    return () => controller.abort();
  }, [cityName, isEnabled]);

  // Ignore stale counts while the next city is loading
  return result && result.cityName === cityName ? result.counts : EMPTY_COUNTS;
}
