"use client";

import { useEffect, useState } from "react";
import { ALL_INDIA_LABEL } from "@/components/shared/layout/city-selector/citySelector.shared";
import { fetchCitySnapshot, type CitySnapshot } from "@/services/citySnapshot.service";

type SnapshotResult = {
  city: string;
  snapshot: CitySnapshot | null;
};

// A failed request only hides the numbers, the description stays visible
export function useCitySnapshot(city: string) {
  const [result, setResult] = useState<SnapshotResult | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const cityFilter = city === ALL_INDIA_LABEL ? undefined : city;

    fetchCitySnapshot(cityFilter, controller.signal)
      .then((snapshot) => setResult({ city, snapshot }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        console.error("Unable to load city snapshot", error);
        setResult({ city, snapshot: null });
      });

    return () => controller.abort();
  }, [city]);

  const isCurrent = result?.city === city;

  return {
    snapshot: isCurrent ? result.snapshot : null,
    isLoading: !isCurrent,
  };
}
