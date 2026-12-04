"use client";

import { useEffect, useState } from "react";
import { ALL_INDIA_LABEL } from "@/components/shared/layout/city-selector/citySelector.shared";
import {
  fetchCitySnapshot,
  type CitySnapshot,
  type CitySnapshotCategory,
} from "@/services/landing/citySnapshot.service";
import { useLandingUrlCriteria } from "../limelight-projects/useLandingUrlCriteria";

type SnapshotResult = {
  key: string;
  snapshot: CitySnapshot | null;
};

const HIDDEN_CATEGORIES = new Set(["pg-co-living", "plot-land"]);

// PG and plots/lands have no snapshot, any other category than commercial keeps the residential snapshot
export function useCitySnapshot(city: string) {
  const criteria = useLandingUrlCriteria();
  const isHidden = HIDDEN_CATEGORIES.has(criteria?.category ?? "");
  const category: CitySnapshotCategory =
    criteria?.category === "commercial-real-estate" ? "commercial" : "residential";
  const requestKey = `${category}:${city}`;
  const [result, setResult] = useState<SnapshotResult | null>(null);

  // A failed request only hides the numbers, the description stays visible
  useEffect(() => {
    if (isHidden) return;
    const controller = new AbortController();
    const cityFilter = city === ALL_INDIA_LABEL ? undefined : city;

    fetchCitySnapshot(category, cityFilter, controller.signal)
      .then((snapshot) => setResult({ key: requestKey, snapshot }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        console.error("Unable to load city snapshot", error);
        setResult({ key: requestKey, snapshot: null });
      });

    return () => controller.abort();
  }, [category, city, requestKey, isHidden]);

  const isCurrent = result?.key === requestKey;

  return {
    isHidden,
    category,
    snapshot: isCurrent ? result.snapshot : null,
    isLoading: !isCurrent,
  };
}
