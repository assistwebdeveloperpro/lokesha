"use client";

import { useEffect, useState } from "react";
import { ALL_INDIA_LABEL } from "@/components/shared/layout/city-selector/citySelector.shared";
import {
  fetchTopLocalities,
  type TopLocalitiesCountScope,
  type TopLocality,
} from "@/services/landing/topLocalities.service";

type TopLocalitiesResult = {
  key: string;
  localities: TopLocality[];
};

// Failures only hide the localities, so the rest of the page is never affected
// Without a scope the backend counts residential properties on sale
export function useTopLocalities(city: string, limit?: number, scope?: TopLocalitiesCountScope | null) {
  const category = scope?.category;
  const listingType = scope?.listingType;
  const subType = scope?.subType;
  const gender = scope?.gender;
  // The list is keyed by its text so a new array with the same foods never refetches
  const foodsKey = scope?.foods?.join(",") ?? "";
  const isSkipped = scope === null;
  const requestKey = `${city}:${limit ?? ""}:${category ?? ""}:${listingType ?? ""}:${subType ?? ""}:${gender ?? ""}:${foodsKey}`;
  const [result, setResult] = useState<TopLocalitiesResult | null>(null);

  useEffect(() => {
    if (isSkipped) return;
    const controller = new AbortController();
    const cityFilter = city === ALL_INDIA_LABEL ? undefined : city;

    fetchTopLocalities(
      { city: cityFilter, limit, category, listingType, subType, gender, foods: foodsKey ? foodsKey.split(",") : undefined },
      controller.signal,
    )
      .then((localities) => setResult({ key: requestKey, localities }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        console.error("Unable to load top localities", error);
        setResult({ key: requestKey, localities: [] });
      });

    return () => controller.abort();
  }, [city, limit, category, listingType, subType, gender, foodsKey, requestKey, isSkipped]);

  const isCurrent = result?.key === requestKey;

  return {
    localities: isCurrent ? result.localities : [],
    isLoading: !isSkipped && !isCurrent,
  };
}
