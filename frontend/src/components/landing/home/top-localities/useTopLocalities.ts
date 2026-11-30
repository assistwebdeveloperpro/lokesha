"use client";

import { useEffect, useState } from "react";
import { ALL_INDIA_LABEL } from "@/components/shared/layout/city-selector/citySelector.shared";
import { fetchTopLocalities, type TopLocality } from "@/services/topLocalities.service";

type TopLocalitiesResult = {
  key: string;
  localities: TopLocality[];
};

// Failures only hide the localities, so the rest of the page is never affected
export function useTopLocalities(city: string, limit?: number) {
  const requestKey = `${city}:${limit ?? ""}`;
  const [result, setResult] = useState<TopLocalitiesResult | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const cityFilter = city === ALL_INDIA_LABEL ? undefined : city;

    fetchTopLocalities({ city: cityFilter, limit }, controller.signal)
      .then((localities) => setResult({ key: requestKey, localities }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        console.error("Unable to load top localities", error);
        setResult({ key: requestKey, localities: [] });
      });

    return () => controller.abort();
  }, [city, limit, requestKey]);

  const isCurrent = result?.key === requestKey;

  return {
    localities: isCurrent ? result.localities : [],
    isLoading: !isCurrent,
  };
}
